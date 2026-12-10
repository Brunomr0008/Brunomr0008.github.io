// aparelhos.js — fase 5: identidade de cada aparelho, master device, aprovar e retirar acesso.
// No Drive, em Portal/aparelhos/:
//   <id>.json         escrito só pelo próprio aparelho: nome, tipo, browser, chave pública, último acesso e o pedido de aprovação
//   <id>.estado.json  escrito só pelo master device: aprovado / retirado / recusado, assinado com a chave dele
//   chave.json        quem é o master device (id e chave pública)
//   pedidos/          pedidos de outros aparelhos para o master device (por exemplo, eliminar uma app de vez)
import * as Drive from './drive.js';
import * as A from './armazem.js';
import qrcode from '../vendor/qrcode.js';
import { chaveDoAparelho } from './cifra.js';

export const V = '3.3';
const VALIDADE = 5 * 60 * 1000;                       // um código de aprovação vale 5 minutos
const LETRAS = 'ACDEFGHJKLMNPQRTUVWXY34679';          // sem letras e algarismos que se confundem (O/0, I/1, S/5, B/8…)
const ALG = { name: 'ECDSA', namedCurve: 'P-256' };
const ASS = { name: 'ECDSA', hash: 'SHA-256' };

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
const deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function sha(texto) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto))); }

/* ---------- identidade deste aparelho (a chave privada nunca sai daqui) ---------- */
export async function impressaoDe(jwk) {
  const h = (await sha(`${jwk.x}.${jwk.y}`)).slice(0, 16).toUpperCase();
  return h.match(/.{4}/g).join('-');
}
export async function identidade() {
  let k = await A.conf.get('chaveAparelho');
  if (!k?.privada || !k?.publica) {
    const par = await crypto.subtle.generateKey(ALG, false, ['sign', 'verify']);   // privada não exportável
    const publica = await crypto.subtle.exportKey('jwk', par.publicKey);
    k = { privada: par.privateKey, publica: { kty: publica.kty, crv: publica.crv, x: publica.x, y: publica.y }, criadaEm: Date.now() };
    k.impressao = await impressaoDe(k.publica);
    await A.conf.set('chaveAparelho', k);
  }
  return k;
}
// O que é este aparelho (para o nome e para o master device saber o que está a aprovar)
// 3.3: um tablet Android com "site para computador" (por exemplo, OnePlus Pad) diz que é Linux: o ecrã tátil denuncia-o
const tatil = () => { try { return (navigator.maxTouchPoints || 0) > 1 && matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
export function descrever(instalado, extra = {}) {
  const ua = navigator.userAgent || '';
  let so = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'Mac' : /CrOS/i.test(ua) ? 'ChromeOS' : /Linux/i.test(ua) ? 'Linux' : 'Outro';
  let movel = /Mobi|iPhone|iPod/i.test(ua) || (/Android/i.test(ua) && /Mobile/i.test(ua));
  let tablet = !movel && (/iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)));
  if (so === 'Linux' && tatil()) { so = 'Android'; tablet = !movel; }          // Android a pedir o site para computador
  if (so === 'Mac' && tatil()) { so = 'iOS'; tablet = true; movel = false; }    // iPad (o iPadOS diz que é um Mac)
  if (extra.so) so = extra.so;
  if (extra.tipo === 'Tablet') { tablet = true; movel = false; } else if (extra.tipo === 'Telemóvel') { movel = true; tablet = false; }
  const tipo = movel ? 'Telemóvel' : tablet ? 'Tablet' : 'PC';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
  const soVer = extra.soVer ? `${so} ${extra.soVer}` : so;
  const quem = extra.modelo ? `${extra.marca ? extra.marca + ' ' : ''}${extra.modelo}` : '';
  return { tipo, so, soVer, browser, marca: extra.marca || '', modelo: extra.modelo || '', instalado: !!instalado,
    nomeSugerido: `${quem || tipo} · ${soVer} · ${browser}${instalado ? ' (instalado)' : ''}` };
}
// A marca de alguns modelos (o browser só dá o código do modelo, e só no Android)
const MARCAS = [[/^OPD/i, 'OnePlus'], [/^CPH/i, 'OPPO/OnePlus'], [/^PH[A-Z]\d/i, 'OPPO'], [/^RMX/i, 'realme'], [/^(LE|KB|NE|PJ[A-Z]|PG[A-Z]|IN|HD|GM)\d/i, 'OnePlus'], [/^SM-/i, 'Samsung'], [/^Pixel/i, 'Google'],
  [/^(M\d{4}|\d{4,5}[A-Z]{2,}|Redmi|POCO|Mi )/i, 'Xiaomi'], [/^(moto|XT\d)/i, 'Motorola'], [/^(Nokia|TA-)/i, 'Nokia'], [/^(HUAWEI|[A-Z]{3}-[A-Z]\d)/i, 'Huawei'], [/^(V\d{4}|vivo)/i, 'vivo'], [/^(Lenovo|TB-)/i, 'Lenovo']];
// 3.3: mais pormenor quando o browser o dá (Chrome e Edge): modelo do Android, Windows 10 ou 11, telemóvel ou tablet
export async function descreverMais(instalado) {
  const extra = {};
  try {
    const d = navigator.userAgentData;
    if (d?.getHighEntropyValues) {
      const h = await d.getHighEntropyValues(['model', 'platform', 'platformVersion', 'formFactors']);
      const SO = { Android: 'Android', Windows: 'Windows', macOS: 'Mac', 'Chrome OS': 'ChromeOS', ChromeOS: 'ChromeOS', iOS: 'iOS' };
      if (SO[h.platform]) extra.so = SO[h.platform];
      const modelo = String(h.model || '').trim();
      if (modelo && modelo !== 'K') { extra.modelo = /^OPD\d/i.test(modelo) ? `Pad (${modelo})` : modelo; extra.marca = (MARCAS.find(([r]) => r.test(modelo)) || [])[1] || ''; if (extra.marca && modelo.toLowerCase().startsWith(extra.marca.toLowerCase())) extra.marca = ''; }
      if (h.platform === 'Windows') { const maior = parseInt(h.platformVersion, 10); if (maior >= 13) extra.soVer = '11'; else if (maior > 0) extra.soVer = '10'; }
      const ff = (h.formFactors || []).map(x => String(x).toLowerCase());
      if (ff.includes('tablet')) extra.tipo = 'Tablet'; else if (ff.includes('mobile')) extra.tipo = 'Telemóvel';
      if (extra.so === 'Android' && !extra.tipo && !d.mobile) extra.tipo = 'Tablet';
    }
  } catch (e) {}
  return descrever(instalado, extra);
}
// O nome que o Portal deu sozinho (para o atualizar quando passa a saber mais do aparelho)
const pareceAuto = (nome, f) => !nome || /^(PC|Tablet|Telemóvel) (Android|iOS|Windows|Mac|Linux|ChromeOS|Outro) · /.test(nome) || (f?.nomeAuto && nome === f.nomeAuto);

/* ---------- assinaturas ---------- */
const CAMPOS = ['id', 'impressao', 'estado', 'em', 'por', 'nonce'];
const canon = o => JSON.stringify(CAMPOS.map(c => o[c] ?? null));
async function assinar(privada, o) { return b64(await crypto.subtle.sign(ASS, privada, new TextEncoder().encode(canon(o)))); }
async function verificarAss(jwk, o, ass) {
  try {
    const k = await crypto.subtle.importKey('jwk', { ...jwk, ext: true }, ALG, false, ['verify']);
    return await crypto.subtle.verify(ASS, k, deB64(ass), new TextEncoder().encode(canon(o)));
  } catch (e) { return false; }
}

/* ---------- Drive ---------- */
const pastaAparelhos = raiz => Drive.pasta('aparelhos', raiz);
async function lerFich(pasta, nome) {
  const f = (await Drive.procurar(nome, pasta, false))[0];
  if (!f) return null;
  try { return await Drive.lerJSON(f.id); } catch (e) { if (e.code === 'sem_token' || e.code === 'rede') throw e; return null; }
}
export async function lerChave(raiz) { return lerFich(await pastaAparelhos(raiz), 'chave.json'); }

// Regista (ou atualiza) a ficha deste aparelho: nome, tipo, chave pública e último acesso
export async function registarEste(raiz, { id, ident, desc, nome, pedido, limparPedido } = {}) {
  const p = await pastaAparelhos(raiz);
  const atual = (await lerFich(p, id + '.json')) || {};
  const auto = !nome && pareceAuto(atual.nome, atual);
  const ficha = {
    ...atual, id, nome: nome || (auto ? desc.nomeSugerido : atual.nome), tipo: desc.tipo, so: desc.so, soVer: desc.soVer || desc.so, marca: desc.marca || '', modelo: desc.modelo || '',
    browser: desc.browser, instalado: desc.instalado,
    chavePublica: ident.publica, impressao: ident.impressao, criadoEm: atual.criadoEm || new Date().toISOString(), ultimoAcesso: new Date().toISOString(),
  };
  if (nome) delete ficha.nomeAuto; else if (auto) ficha.nomeAuto = ficha.nome;
  // fase 6: a chave pública de cifra deste aparelho (para lhe fecharem a chave dos dados)
  try { ficha.chaveCifra = (await chaveDoAparelho()).publica; } catch (e) {}
  if (pedido) ficha.pedido = pedido;
  if (limparPedido) delete ficha.pedido;
  await Drive.escreverJSON(id + '.json', p, ficha);
  return ficha;
}
// 3.3: tirar um aparelho da lista (a ficha, o estado e a chave dos dados dele). Usado por "Repor este aparelho"
// (o próprio aparelho sai) e por "Remover da lista" no master device.
export async function tirarDaLista(raiz, id) {
  const p = await pastaAparelhos(raiz);
  for (const nome of [id + '.json', id + '.estado.json']) for (const f of await Drive.procurar(nome, p, false)) await Drive.paraOLixo(f.id);
  try { const c = await Drive.pasta('chaves', raiz); for (const f of await Drive.procurar(id + '.key', c, false)) await Drive.paraOLixo(f.id); } catch (e) {}
}

// Pedido de aprovação novo: código de 6 caracteres, válido 5 minutos, só serve uma vez
export function novoCodigo() {
  const r = crypto.getRandomValues(new Uint8Array(6));
  return [...r].map(x => LETRAS[x % LETRAS.length]).join('');
}
const hashPedido = (id, codigo, nonce) => sha(`${id}:${codigo.toUpperCase()}:${nonce}`);
export async function novoPedido(raiz, { id, ident, desc }) {
  const codigo = novoCodigo();
  const nonce = hex(crypto.getRandomValues(new Uint8Array(12)));
  const expira = Date.now() + VALIDADE;
  const pedido = { hash: await hashPedido(id, codigo, nonce), nonce, expira, criadoEm: Date.now() };
  await registarEste(raiz, { id, ident, desc, pedido });
  return { codigo, nonce, expira };
}
// O que vai no QR: um endereço do Portal que o master device abre (também com a câmara normal do telemóvel)
export const textoQR = (id, codigo) => `${location.origin}/#aprovar=${encodeURIComponent(id)}.${codigo}`;
export function qrSVG(texto, cel = 5) {
  const q = qrcode(0, 'M'); q.addData(texto); q.make();
  return q.createSvgTag({ cellSize: cel, margin: 3, scalable: true });
}

// Lista todos os aparelhos: fichas + estados (com a assinatura verificada contra o master device)
export async function listar(raiz) {
  const p = await pastaAparelhos(raiz);
  const fichs = await Drive.listar(p);
  const chave = await lerChave(raiz);
  const porId = new Map();
  for (const f of fichs) {
    const m = f.name.match(/^(.+?)(\.estado)?\.json$/);
    if (!m || f.name === 'chave.json' || f.mimeType === 'application/vnd.google-apps.folder') continue;
    const x = porId.get(m[1]) || { id: m[1] };
    const k = m[2] ? 'estado' : 'ficha';   // 3.3: se houver cópias repetidas, vale a mais recente
    if (!x[k] || (f.modifiedTime || '') > (x[k].modifiedTime || '')) x[k] = f;
    porId.set(m[1], x);
  }
  const out = [];
  for (const x of porId.values()) {
    x.fichaId = x.ficha?.id; x.estadoId = x.estado?.id;
    if (!x.fichaId) continue;
    let ficha = null, est = null;
    try { ficha = await Drive.lerJSON(x.fichaId); } catch (e) { if (e.code === 'sem_token' || e.code === 'rede') throw e; continue; }
    if (x.estadoId) { try { est = await Drive.lerJSON(x.estadoId); } catch (e) { if (e.code === 'sem_token' || e.code === 'rede') throw e; } }
    const eChave = chave?.aparelho === ficha.id;
    out.push({ ...ficha, estado: eChave ? 'aprovado' : await estadoValido(est, ficha, chave), estadoBruto: est, eChave });
  }
  return { aparelhos: out.sort((a, b) => (b.ultimoAcesso || '').localeCompare(a.ultimoAcesso || '')), chave };
}
async function estadoValido(est, ficha, chave) {
  if (!chave) return 'livre';                                   // ainda não há master device: entra quem tem a conta e o PIN
  if (!est || est.id !== ficha.id || est.impressao !== ficha.impressao) return 'pendente';
  // vale a assinatura do master device atual (ou do anterior, enquanto o novo ainda não assinou outra vez)
  const ok = (await verificarAss(chave.chavePublica, est, est.assinatura)) || (chave.anterior?.chavePublica && await verificarAss(chave.anterior.chavePublica, est, est.assinatura));
  if (!ok) return 'pendente';
  return est.estado;                                            // aprovado / retirado / recusado
}
// O estado deste aparelho: 'livre' (sem master device), 'aprovado', 'pendente', 'recusado' ou 'retirado'
export async function estadoDeste(raiz, { id, ident }) {
  const p = await pastaAparelhos(raiz);
  const chave = await lerChave(raiz);
  if (!chave) return { estado: 'livre', chave: null };
  if (chave.aparelho === id && chave.impressao === ident.impressao) return { estado: 'aprovado', chave, souChave: true };
  if (chave.anterior?.aparelho === id) return { estado: 'aprovado', chave };   // acabou de passar a chave a outro aparelho
  const est = await lerFich(p, id + '.estado.json');
  return { estado: await estadoValido(est, { id, impressao: ident.impressao }, chave), chave, est };
}

/* ---------- só no master device ---------- */
async function escreverEstado(raiz, { alvo, estado, nonce, eu, ident }) {
  const p = await pastaAparelhos(raiz);
  const o = { id: alvo.id, impressao: alvo.impressao, estado, em: new Date().toISOString(), por: eu, nonce: nonce || null };
  o.assinatura = await assinar(ident.privada, o);
  o.nomeNaAltura = alvo.nome || null;
  await Drive.escreverJSON(alvo.id + '.estado.json', p, o);
  return o;
}
// Encontra o pedido de aprovação de um código (lido no QR ou escrito à mão). Devolve a ficha do aparelho ou um erro.
export async function procurarPedido(raiz, codigo, idDoQR = null) {
  codigo = String(codigo || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (codigo.length !== 6) return { erro: 'O código tem 6 caracteres.' };
  const { aparelhos } = await listar(raiz);
  for (const a of aparelhos) {
    if (idDoQR && a.id !== idDoQR) continue;
    if (!a.pedido) continue;
    if ((await hashPedido(a.id, codigo, a.pedido.nonce)) !== a.pedido.hash) continue;
    if (a.estadoBruto?.nonce === a.pedido.nonce) return { erro: 'Este código já foi usado. Pede um código novo no outro aparelho.' };
    if (Date.now() > a.pedido.expira) return { erro: 'Este código já passou dos 5 minutos. Pede um código novo no outro aparelho.' };
    return { aparelho: a };
  }
  return { erro: 'Não encontrei nenhum pedido com este código (confirma as letras, ou pede um código novo).' };
}
export async function aprovar(raiz, alvo, { eu, ident }) { return escreverEstado(raiz, { alvo, estado: 'aprovado', nonce: alvo.pedido?.nonce, eu, ident }); }
export async function recusar(raiz, alvo, { eu, ident }) { return escreverEstado(raiz, { alvo, estado: 'recusado', nonce: alvo.pedido?.nonce, eu, ident }); }
export async function retirar(raiz, alvo, { eu, ident }) { return escreverEstado(raiz, { alvo, estado: 'retirado', eu, ident }); }

// Este aparelho passa a ser o master device. "manter": aparelhos que continuam aprovados (assinados de novo com a chave nova);
// se não for indicado, ficam os que estavam aprovados. "retirarAntigo": o master device antigo perde o acesso (por exemplo, perdeu-se).
export async function tornarChave(raiz, { id, ident, desc, nome, manter = null, retirarAntigo = false }) {
  const p = await pastaAparelhos(raiz);
  await registarEste(raiz, { id, ident, desc, nome, limparPedido: true });
  const antiga = await lerChave(raiz);
  const antes = await listar(raiz);
  if (!manter) {
    manter = antes.aparelhos.filter(a => a.estado === 'aprovado' || a.estado === 'livre').map(a => a.id);
    if (antiga?.anterior?.aparelho) manter.push(antiga.anterior.aparelho);   // quem passou a chave continua aprovado
  }
  await Drive.escreverJSON('chave.json', p, { aparelho: id, nome: nome || desc.nomeSugerido, chavePublica: ident.publica, impressao: ident.impressao, definidoEm: new Date().toISOString() });
  for (const a of antes.aparelhos) {
    if (a.id === id) continue;
    if (retirarAntigo && antiga && a.id === antiga.aparelho) { await escreverEstado(raiz, { alvo: a, estado: 'retirado', eu: id, ident }); continue; }
    if (manter.includes(a.id) && a.estado !== 'retirado') await escreverEstado(raiz, { alvo: a, estado: 'aprovado', eu: id, ident });
  }
  return { mantidos: manter.length };
}
// Passar a chave a outro aparelho já aprovado. O outro assume-a quando abrir o Portal (e assina outra vez os aparelhos aprovados).
export async function passarChave(raiz, alvo, { eu, ident, nome }) {
  const p = await pastaAparelhos(raiz);
  await Drive.escreverJSON('chave.json', p, { aparelho: alvo.id, nome: alvo.nome, chavePublica: alvo.chavePublica, impressao: alvo.impressao, definidoEm: new Date().toISOString(), aAssumir: true,
    anterior: { aparelho: eu, nome, chavePublica: ident.publica } });
}

/* ---------- pedidos para o master device (eliminar uma app de vez noutro aparelho) ---------- */
async function pastaPedidos(raiz) { return Drive.pasta('pedidos', await pastaAparelhos(raiz)); }
export async function pedirEliminar(raiz, { app, nome, eu, nomeAparelho }) {
  const p = await pastaPedidos(raiz);
  await Drive.escreverJSON(`eliminar-${app}.json`, p, { tipo: 'eliminar', app, nome, por: eu, porNome: nomeAparelho, em: new Date().toISOString() });
}
export async function pedidosPendentes(raiz) {
  const p = await pastaPedidos(raiz);
  const out = [];
  for (const f of await Drive.listar(p)) {
    if (!f.name.endsWith('.json')) continue;
    try { out.push({ ...(await Drive.lerJSON(f.id)), ficheiro: f.id }); } catch (e) { if (e.code === 'sem_token' || e.code === 'rede') throw e; }
  }
  return out;
}
export async function fecharPedido(ficheiroId) { try { await Drive.paraOLixo(ficheiroId); } catch (e) {} }
