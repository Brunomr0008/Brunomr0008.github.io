// correio.js — códigos de uso único enviados para o email de recuperação, pelo Gmail do próprio Bruno
// Só a permissão gmail.send: o Portal pode enviar emails, nunca os ler. Pedida só quando é precisa.

import * as Drive from './drive.js';

export const V = '3.1';
export const ESCOPO_GMAIL = 'https://www.googleapis.com/auth/gmail.send';
const API = 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send';

let token = null, expira = 0, cliente = null, clienteId = null, pendente = null;
function erro(code, msg) { const e = new Error(msg || code); e.code = code; return e; }

export function temToken() { return !!token && Date.now() < expira - 60000; }

// Tem de ser chamado a partir de um toque (o Google abre uma janela). Pede o Drive e o envio de emails juntos.
export async function pedirToken(idCliente, email) {
  await Drive.prepararGIS();
  return new Promise((res, rej) => {
    if (!cliente || clienteId !== idCliente) {
      clienteId = idCliente;
      cliente = google.accounts.oauth2.initTokenClient({
        client_id: idCliente,
        scope: Drive.ESCOPO + ' ' + ESCOPO_GMAIL,
        include_granted_scopes: true,
        callback: r => {
          const p = pendente; pendente = null; if (!p) return;
          if (r.error) return p.rej(erro('google', 'O Google recusou: ' + r.error));
          if (!google.accounts.oauth2.hasGrantedAllScopes(r, ESCOPO_GMAIL))
            return p.rej(erro('google', 'É preciso autorizar o Portal a enviar emails (a caixa do Gmail estava desligada).'));
          token = r.access_token; expira = Date.now() + (+r.expires_in || 3600) * 1000;
          if (google.accounts.oauth2.hasGrantedAllScopes(r, Drive.ESCOPO)) Drive.definirToken(token, expira);
          p.res(true);
        },
        error_callback: e => {
          const p = pendente; pendente = null; if (!p) return;
          p.rej(erro('google', e?.type === 'popup_closed' ? 'A janela do Google foi fechada.'
            : e?.type === 'popup_failed_to_open' ? 'O browser bloqueou a janela do Google. Permite janelas para este site e tenta outra vez.'
            : 'Erro do Google: ' + (e?.type || e?.message || 'desconhecido')));
        },
      });
    }
    pendente = { res, rej };
    const op = { prompt: '' };
    if (email) op.login_hint = email;
    cliente.requestAccessToken(op);
  });
}

const utf8 = s => new TextEncoder().encode(s);
const b64 = u => { let t = ''; for (const c of u) t += String.fromCharCode(c); return btoa(t); };
const b64url = u => b64(u).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export function valido(email) { return /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(String(email || '').trim()); }

// Envia um email de texto (para o próprio Bruno). Lança erro com code 'gmail_desligado' se a Gmail API não estiver ligada.
export async function enviar(para, assunto, texto) {
  if (!temToken()) throw erro('sem_token_gmail', 'É preciso autorizar o envio de emails.');
  if (!valido(para)) throw erro('email', 'O endereço de email não parece certo.');
  const corpo = b64(utf8(texto)).replace(/.{76}/g, '$&\r\n');
  const msg = [`To: ${para.trim()}`, `Subject: =?UTF-8?B?${b64(utf8(assunto))}?=`, 'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', corpo].join('\r\n');
  let r;
  try {
    r = await fetch(API, { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify({ raw: b64url(utf8(msg)) }) });
  } catch (e) { throw erro('rede', 'Sem ligação ao Gmail.'); }
  if (r.status === 401) { token = null; throw erro('sem_token_gmail', 'A autorização do Gmail expirou. Tenta outra vez.'); }
  if (!r.ok) {
    let t = ''; try { t = await r.text(); } catch (e) {}
    if (/has not been used|is disabled|SERVICE_DISABLED|accessNotConfigured/i.test(t))
      throw erro('gmail_desligado', 'A Gmail API ainda não está ligada no Google Cloud (projeto Portal). Liga-a uma vez: guia 7, "Gmail API".');
    let m = t; try { m = JSON.parse(t).error.message; } catch (e) {}
    throw erro('gmail', `Gmail (${r.status}): ${String(m).slice(0, 200)}`);
  }
  return true;
}

/* ---------- códigos de uso único (6 algarismos, 10 minutos, 3 tentativas) ---------- */
export const VALIDADE = 10 * 60000;
export function novoCodigo() {
  const n = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000;
  return String(n).padStart(6, '0');
}
async function resumo(sal, codigo) {
  const d = new Uint8Array([...sal, ...utf8(codigo)]);
  return b64(new Uint8Array(await crypto.subtle.digest('SHA-256', d)));
}
// O que se guarda (neste aparelho): nunca o código, só o resumo
export async function prepararCodigo(codigo, motivo) {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  return { motivo, sal: b64(sal), resumo: await resumo(sal, codigo), ate: Date.now() + VALIDADE, tentativas: 0 };
}
// Devolve 'ok', 'errado', 'expirou' ou 'esgotado' (e atualiza g.tentativas)
export async function conferir(g, codigo) {
  if (!g || Date.now() > g.ate) return 'expirou';
  if (g.tentativas >= 3) return 'esgotado';
  const sal = Uint8Array.from(atob(g.sal), c => c.charCodeAt(0));
  if (await resumo(sal, String(codigo || '').replace(/\D/g, '')) === g.resumo) return 'ok';
  g.tentativas++;
  return g.tentativas >= 3 ? 'esgotado' : 'errado';
}
