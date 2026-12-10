// cifra.js — fase 6: chave dos dados, código de recuperação e cifra dos registos.
//
// A "chave dos dados" (AES-GCM 256) cifra os registos das apps que escolheres (os PDFs e outros ficheiros nunca são cifrados).
// Guarda-se num "molho" com versões: {versao: N, chaves: {1: …, 2: …}}. Retirar o acesso a um aparelho cria uma versão nova;
// os registos novos usam sempre a mais recente, e os antigos continuam a ler-se com as anteriores.
//
// No Drive, em Portal/chaves/:
//   <aparelho>.key     o molho, fechado para a chave de cifra desse aparelho (ECDH P-256; só esse aparelho o abre)
//   recuperacao.json   chave de recuperação: a parte pública, e a privada fechada com o código de recuperação (PBKDF2)
//   recuperacao.key    o molho, fechado para a chave de recuperação
//   politica.json      que apps têm os registos cifrados: {apps: {<app>: {registos: true}}}
import * as Drive from './drive.js';
import * as A from './armazem.js';

export const V = '3.1';
const ECDH = { name: 'ECDH', namedCurve: 'P-256' };
const ITER = 310000;
const LETRAS = 'ACDEFGHJKLMNPQRTUVWXY34679';   // sem letras e algarismos que se confundem

const te = new TextEncoder(), td = new TextDecoder();
const b64 = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
const deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const erro = (code, msg) => Object.assign(new Error(msg), { code });

/* ---------- chave de cifra deste aparelho (ECDH; a privada não sai daqui) ---------- */
export async function chaveDoAparelho() {
  let k = await A.conf.get('chaveCifra');
  if (!k?.privada || !k?.publica) {
    const par = await crypto.subtle.generateKey(ECDH, false, ['deriveBits']);
    const pub = await crypto.subtle.exportKey('jwk', par.publicKey);
    k = { privada: par.privateKey, publica: { kty: pub.kty, crv: pub.crv, x: pub.x, y: pub.y }, criadaEm: Date.now() };
    await A.conf.set('chaveCifra', k);
  }
  return k;
}

/* ---------- fechar e abrir para uma chave pública (ECDH efémero + HKDF + AES-GCM) ---------- */
async function chaveDeBits(bits, iv) {
  const base = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: iv, info: te.encode('portal-molho-v1') }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function fecharPara(publicaJwk, bytes) {
  const pub = await crypto.subtle.importKey('jwk', { ...publicaJwk, ext: true }, ECDH, false, []);
  const eph = await crypto.subtle.generateKey(ECDH, true, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: pub }, eph.privateKey, 256);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const k = await chaveDeBits(bits, iv);
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, bytes);
  const epk = await crypto.subtle.exportKey('jwk', eph.publicKey);
  return { epk: { kty: epk.kty, crv: epk.crv, x: epk.x, y: epk.y }, iv: b64(iv), ct: b64(ct) };
}
export async function abrirCom(privada, f) {
  const epk = await crypto.subtle.importKey('jwk', { ...f.epk, ext: true }, ECDH, false, []);
  const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: epk }, privada, 256);
  const iv = deB64(f.iv);
  const k = await chaveDeBits(bits, iv);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, deB64(f.ct)));
}

/* ---------- o molho de chaves dos dados ---------- */
export function novoMolho() {
  return { versao: 1, chaves: { 1: b64(crypto.getRandomValues(new Uint8Array(32))) }, criadoEm: new Date().toISOString() };
}
export function rodarMolho(m) {
  const v = (m.versao || 0) + 1;
  return { ...m, versao: v, chaves: { ...m.chaves, [v]: b64(crypto.getRandomValues(new Uint8Array(32))) }, rodadoEm: new Date().toISOString() };
}
const molhoBytes = m => te.encode(JSON.stringify({ versao: m.versao, chaves: m.chaves, criadoEm: m.criadoEm || null }));
const molhoDe = bytes => JSON.parse(td.decode(bytes));
let cacheChaves = new Map();
export async function molhoLocal() { return (await A.conf.get('molho')) || null; }
export async function guardarMolho(m) { cacheChaves = new Map(); await A.conf.set('molho', m); }
async function chaveVersao(m, v) {
  const k = cacheChaves.get(v);
  if (k) return k;
  const raw = m?.chaves?.[v];
  if (!raw) throw erro('sem_chave', `Este aparelho não tem a chave dos dados (versão ${v}).`);
  const c = await crypto.subtle.importKey('raw', deB64(raw), 'AES-GCM', false, ['encrypt', 'decrypt']);
  cacheChaves.set(v, c);
  return c;
}

/* ---------- cifrar e decifrar os dados de um registo ---------- */
// O que fica no Drive em vez de "dados": {v, iv, ct}. O endereço do registo (app/coleção/id) entra na verificação,
// por isso um registo cifrado não pode ser trocado por outro.
export async function cifrarDados(m, app, col, id, dados) {
  if (!m) throw erro('sem_chave', 'Este aparelho ainda não tem a chave dos dados.');
  const v = m.versao;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(`${app}/${col}/${id}`) }, await chaveVersao(m, v), te.encode(JSON.stringify(dados ?? {})));
  return { alg: 'AES-GCM-256', v, iv: b64(iv), ct: b64(ct) };
}
export async function decifrarDados(m, app, col, id, c) {
  if (!m) throw erro('sem_chave', 'Este aparelho ainda não tem a chave dos dados.');
  try {
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(c.iv), additionalData: te.encode(`${app}/${col}/${id}`) }, await chaveVersao(m, c.v), deB64(c.ct));
    return JSON.parse(td.decode(pt));
  } catch (e) {
    if (e.code === 'sem_chave') throw e;
    throw erro('nao_decifra', 'Não foi possível decifrar um registo (chave errada ou ficheiro alterado).');
  }
}

/* ---------- Drive: pasta chaves ---------- */
const pastaChaves = raiz => Drive.pasta('chaves', raiz);
async function lerFich(pasta, nome) {
  const f = (await Drive.procurar(nome, pasta, false))[0];
  if (!f) return null;
  try { return { ...(await Drive.lerJSON(f.id)), _id: f.id }; } catch (e) { if (e.code === 'sem_token' || e.code === 'rede') throw e; return null; }
}
export async function lerPolitica(raiz) { return (await lerFich(await pastaChaves(raiz), 'politica.json')) || { apps: {} }; }
export async function escreverPolitica(raiz, pol) {
  const p = await pastaChaves(raiz);
  const { _id, ...limpo } = pol;
  await Drive.escreverJSON('politica.json', p, { ...limpo, alteradaEm: new Date().toISOString() });
}
export async function existeRecuperacao(raiz) { return !!(await lerFich(await pastaChaves(raiz), 'recuperacao.json')); }

// Email de recuperação (3.1): escondido, cifrado com a chave dos dados em Portal/chaves/email.json
export async function existeEmailRec(raiz) { return !!(await lerFich(await pastaChaves(raiz), 'email.json')); }
export async function guardarEmailRec(raiz, m, email, { por } = {}) {
  const cifra = await cifrarDados(m, 'portal', 'recuperacao', 'email', { email: String(email).trim() });
  await Drive.escreverJSON('email.json', await pastaChaves(raiz), { cifra, por: por || null, em: new Date().toISOString() });
}
export async function lerEmailRec(raiz, m) {
  const f = await lerFich(await pastaChaves(raiz), 'email.json');
  if (!f?.cifra) return null;
  return (await decifrarDados(m, 'portal', 'recuperacao', 'email', f.cifra))?.email || null;
}

// O molho para este aparelho (Portal/chaves/<id>.key): abre-o com a chave de cifra deste aparelho
export async function receberMolho(raiz, id) {
  const f = await lerFich(await pastaChaves(raiz), id + '.key');
  if (!f) return null;
  const k = await chaveDoAparelho();
  try { return molhoDe(await abrirCom(k.privada, f)); }
  catch (e) { return null; }   // fechado para uma chave antiga deste aparelho (por exemplo, depois de "Repor")
}
// Fecha o molho para cada aparelho (com chave de cifra) e para a recuperação; apaga as chaves de quem não está na lista
export async function distribuir(raiz, m, aparelhos, { por } = {}) {
  const p = await pastaChaves(raiz);
  const bytes = molhoBytes(m);
  const ok = new Set();
  for (const a of aparelhos) {
    if (!a.chaveCifra) continue;
    const f = await fecharPara(a.chaveCifra, bytes);
    await Drive.escreverJSON(a.id + '.key', p, { para: a.id, nome: a.nome || null, versao: m.versao, ...f, por: por || null, em: new Date().toISOString() });
    ok.add(a.id + '.key');
  }
  const rec = await lerFich(p, 'recuperacao.json');
  if (rec?.publica) {
    const f = await fecharPara(rec.publica, bytes);
    await Drive.escreverJSON('recuperacao.key', p, { para: 'recuperacao', versao: m.versao, ...f, por: por || null, em: new Date().toISOString() });
  }
  // quem já não está aprovado deixa de ter o molho
  for (const f of await Drive.listar(p)) {
    if (f.name.endsWith('.key') && f.name !== 'recuperacao.key' && !ok.has(f.name)) { try { await Drive.paraOLixo(f.id); } catch (e) {} }
  }
  return ok.size;
}

/* ---------- código de recuperação ---------- */
export function novoCodigoRecuperacao() {
  const r = crypto.getRandomValues(new Uint8Array(24));
  const s = [...r].map(x => LETRAS[x % LETRAS.length]).join('');
  return s.match(/.{4}/g).join('-');                       // 6 grupos de 4: ~112 bits
}
const normalizar = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
async function chaveDoCodigo(codigo, sal, iter = ITER) {
  const base = await crypto.subtle.importKey('raw', te.encode(normalizar(codigo)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: iter }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
// Cria (ou troca) o código de recuperação. Devolve o código: só se mostra esta vez.
export async function criarRecuperacao(raiz, m, { por } = {}) {
  const p = await pastaChaves(raiz);
  const codigo = novoCodigoRecuperacao();
  const par = await crypto.subtle.generateKey(ECDH, true, ['deriveBits']);
  const pkcs8 = await crypto.subtle.exportKey('pkcs8', par.privateKey);
  const pub = await crypto.subtle.exportKey('jwk', par.publicKey);
  const sal = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await chaveDoCodigo(codigo, sal), pkcs8);
  await Drive.escreverJSON('recuperacao.json', p, {
    publica: { kty: pub.kty, crv: pub.crv, x: pub.x, y: pub.y },
    privadaFechada: { sal: b64(sal), iter: ITER, iv: b64(iv), ct: b64(ct) },
    criadoEm: new Date().toISOString(), por: por || null,
  });
  const f = await fecharPara(pub, molhoBytes(m));
  await Drive.escreverJSON('recuperacao.key', p, { para: 'recuperacao', versao: m.versao, ...f, por: por || null, em: new Date().toISOString() });
  return codigo;
}
// Confirma o código e devolve o molho. Lança "codigo_errado" se o código não servir.
export async function usarRecuperacao(raiz, codigo) {
  const p = await pastaChaves(raiz);
  const rec = await lerFich(p, 'recuperacao.json');
  if (!rec) throw erro('sem_recuperacao', 'Ainda não foi criado nenhum código de recuperação.');
  let priv;
  try {
    const pf = rec.privadaFechada;
    const pkcs8 = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(pf.iv) }, await chaveDoCodigo(codigo, deB64(pf.sal), pf.iter || ITER), deB64(pf.ct));
    priv = await crypto.subtle.importKey('pkcs8', pkcs8, ECDH, false, ['deriveBits']);
  } catch (e) { throw erro('codigo_errado', 'O código de recuperação não está certo.'); }
  const f = await lerFich(p, 'recuperacao.key');
  if (!f) throw erro('sem_recuperacao', 'Falta a chave de recuperação no Drive.');
  return molhoDe(await abrirCom(priv, f));
}
