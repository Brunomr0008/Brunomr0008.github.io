// digital.js — entrar com a impressão digital (ou o rosto), fase 7
// Usa o leitor do próprio aparelho (WebAuthn, "passkey" de plataforma). O Portal guarda só a chave pública
// e o número da credencial, neste aparelho; a impressão digital nunca sai do telemóvel.
// Cada entrada assina um desafio novo, que o Portal confere com a chave pública.

export const V = '3.1';

const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u)));
const deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const b64url = u => b64(u).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const aleatorio = n => crypto.getRandomValues(new Uint8Array(n));
function erro(code, msg) { const e = new Error(msg || code); e.code = code; return e; }

// Este aparelho tem leitor de impressão digital (ou rosto) que o browser consegue usar?
export async function disponivel() {
  try { return !!window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); }
  catch (e) { return false; }
}

function traduzir(e) {
  if (e?.name === 'NotAllowedError') return erro('cancelado', 'Cancelado (ou o tempo acabou).');
  if (e?.name === 'InvalidStateError') return erro('existe', 'Este aparelho já tem uma impressão digital do Portal.');
  if (e?.name === 'NotSupportedError') return erro('nao_suportado', 'Este aparelho ou browser não suporta.');
  if (e?.name === 'SecurityError') return erro('seguranca', 'O browser recusou (endereço não seguro).');
  return e;
}

// Liga: cria a credencial no leitor do aparelho. Devolve o que se guarda neste aparelho.
export async function registar(nome) {
  let c;
  try {
    c = await navigator.credentials.create({ publicKey: {
      rp: { name: 'Portal' },
      user: { id: aleatorio(16), name: 'portal', displayName: 'Portal · ' + (nome || 'este aparelho') },
      challenge: aleatorio(32),
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
      timeout: 60000, attestation: 'none',
    } });
  } catch (e) { throw traduzir(e); }
  const pk = c.response.getPublicKey?.(), alg = c.response.getPublicKeyAlgorithm?.();
  if (!pk || (alg !== -7 && alg !== -257)) throw erro('nao_suportado', 'Este browser não dá a chave pública da impressão digital.');
  return { id: b64(c.rawId), pk: b64(pk), alg, em: new Date().toISOString() };
}

// DER (ECDSA) → r|s de 32 bytes cada, como o WebCrypto quer
function derParaRS(der) {
  let i = 2; if (der[1] & 0x80) i += der[1] & 0x7f;
  const ler = () => { if (der[i++] !== 2) throw erro('assinatura'); const n = der[i++]; const v = der.slice(i, i + n); i += n; return v; };
  const fixo = v => { while (v.length > 32 && v[0] === 0) v = v.slice(1); const o = new Uint8Array(32); o.set(v, 32 - v.length); return o; };
  const r = fixo(ler()), s = fixo(ler()); const o = new Uint8Array(64); o.set(r); o.set(s, 32); return o;
}

// Pede a impressão digital e confere a assinatura. Devolve true, ou lança um erro.
export async function verificar(g) {
  if (!g?.id) throw erro('sem_digital', 'A impressão digital não está ligada neste aparelho.');
  const desafio = aleatorio(32);
  let a;
  try {
    a = await navigator.credentials.get({ publicKey: {
      challenge: desafio, timeout: 60000, userVerification: 'required',
      allowCredentials: [{ type: 'public-key', id: deB64(g.id), transports: ['internal'] }],
    } });
  } catch (e) { throw traduzir(e); }
  const cd = new Uint8Array(a.response.clientDataJSON), ad = new Uint8Array(a.response.authenticatorData);
  const cliente = JSON.parse(new TextDecoder().decode(cd));
  if (cliente.type !== 'webauthn.get' || cliente.challenge !== b64url(desafio) || cliente.origin !== location.origin) throw erro('falhou', 'A resposta do leitor não confere.');
  const rp = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(location.hostname)));
  if (!rp.every((v, i) => v === ad[i])) throw erro('falhou', 'A resposta do leitor não é deste endereço.');
  const flags = ad[32];
  if (!(flags & 1) || !(flags & 4)) throw erro('falhou', 'O leitor não confirmou a impressão digital.');
  const assinado = new Uint8Array(ad.length + 32);
  assinado.set(ad); assinado.set(new Uint8Array(await crypto.subtle.digest('SHA-256', cd)), ad.length);
  const sig = new Uint8Array(a.response.signature);
  let ok;
  if (g.alg === -7) {
    const k = await crypto.subtle.importKey('spki', deB64(g.pk), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, derParaRS(sig), assinado);
  } else {
    const k = await crypto.subtle.importKey('spki', deB64(g.pk), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', k, sig, assinado);
  }
  if (!ok) throw erro('falhou', 'A assinatura da impressão digital não confere.');
  return true;
}
