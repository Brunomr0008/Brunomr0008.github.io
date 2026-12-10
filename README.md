# Portal — LEIA-ME (versão 3.3)

> Guia completo e ilustrado: os PDFs "Portal - Guias". Este ficheiro é o resumo técnico.

O Portal abre e gere as tuas apps (as que fazes nos chats do Claude). Guarda tudo no teu Google Drive e funciona sem internet.

## Novidades (cada versão: título em inglês, até 40 caracteres, e descrição em português)

| Versão | Data | Título | O que mudou |
|---|---|---|---|
| 3.3 | 10/12/2026 | Master device, device fixes | O telemóvel-chave passa a chamar-se **master device** (pode ser qualquer aparelho). Mudar o nome de um aparelho já funciona e mostra "A guardar…", "Guardado" ou o erro; o mesmo em passar o master device, retirar acesso e remover da lista. Os aparelhos mostram a marca e o modelo quando o browser os dá (Android) e o Windows 10 ou 11; um tablet Android em modo computador (por exemplo, OnePlus Pad) já não aparece como PC Linux. Repor este aparelho tira-o também da lista; no master device, Repor fica bloqueado até passares a função a outro aparelho. No master device, os aparelhos retirados, recusados ou com pedidos caducados têm "Remover da lista". Leituras do Drive sempre frescas e sem ficheiros repetidos. |
| 3.2 | 10/12/2026 | Tidier settings, simpler PIN screen | Definições mais arrumadas: Aspeto, Transferências, Este aparelho (com os Aparelhos), Segurança (com o Google Drive, a palavra-passe de eliminação, a impressão digital e a cifra e recuperação), Histórico e Sobre. Textos mais curtos. A palavra-passe de eliminação mostra só Criar ou Mudar, conforme já exista. O código de recuperação escreve-se com o travessão posto sozinho e no máximo 24 letras. Ecrã do PIN mais simples: logótipo maior, sem o botão ✓ (entra sozinho quando o PIN está completo), ⌫ à direita e a impressão digital à esquerda. O nome do Portal pode mudar no config.js (para um segundo Portal noutra conta). |
| 3.1 | 09/12/2026 | Fingerprint, recovery email, fixes | Impressão digital (fase 7): em Definições → Segurança ligas a entrada com a impressão digital (ou o rosto), só nesse aparelho; no ecrã do PIN o Portal pede-a logo e o PIN continua a funcionar. Email de recuperação escondido: definido no telemóvel-chave, com o código de recuperação, fica cifrado no Drive e não aparece em lado nenhum; se te esqueceres do PIN, da palavra-passe de eliminação ou do código, o Portal envia para lá um código de 6 algarismos pelo teu Gmail (vale 10 minutos). Cifra mais segura: só o telemóvel-chave a liga ou desliga, uma app de cada vez, com borda vermelha enquanto os registos vão para o Drive e verde quando está tudo enviado; desligar pede o código de recuperação; criar um código novo por cima pede o atual (ou um código por email). Corrigidas as linhas repetidas na lista da cifra. Tamanho da letra só no Portal (as apps ficam como são) e sem encolher o ecrã. Logótipo em grafite e lima e tema novo Grafite. |
| 3.0 | 09/12/2026 | Phase 6: encryption, recovery, new look | Fase 6: cifra e recuperação. Em Definições → Cifra e recuperação, no telemóvel-chave, crias o código de recuperação (24 letras, para guardar em papel; também se pode imprimir ou enviar para um email). A partir daí escolhes, app a app, se os registos ficam cifrados no Drive (AES-GCM 256): quem abrir o Drive com a tua conta não os lê; só os aparelhos aprovados, pelo Portal. Os PDFs ficam sempre normais. Cada aparelho aprovado recebe a chave dos dados fechada só para ele; ao retirar o acesso a um aparelho, a chave é trocada. Telemóvel-chave perdido: outro aparelho assume só com o código de recuperação. Esqueceste o PIN (em todos os aparelhos) ou a palavra-passe de eliminação: mudas com o código de recuperação. Aspeto novo, mais minimalista: cores e logotipo novos, início com saudação e cartões mais limpos, teclado do PIN mais pequeno; tamanho da letra de 50% a 150% em Definições → Aspeto. |
| 2.3 | 28/11/2026 | Fix false conflict warnings | Corrigido o aviso "Um registo mudou em dois aparelhos" que aparecia ao mudar coisas numa app (ex.: Mala de Viagem) só num aparelho: quando a app voltava a gravar durante um envio, o Portal confundia o próprio envio com outro aparelho. Agora reconhece o que ele próprio enviou; os conflitos verdadeiros continuam a ser avisados. |
| 2.2 | 28/11/2026 | Phase 5: device approval | Fase 5: telemóvel-chave (Definições → Aparelhos). Um aparelho novo só entra depois de aprovado: QR e código de 6 caracteres (5 minutos, uma vez), aprovação assinada; retirar acesso (o aparelho apaga o que tinha); eliminar de vez noutro aparelho é um pedido ao telemóvel-chave; passar a chave; telemóvel perdido: outro assume com a palavra-passe de eliminação. Documentação: espaço de cada pasta. |
| 2.1 | 28/11/2026 | Lock closes windows, deletion password | Ao bloquear, fecham-se todas as janelas abertas (as transferências continuam). Definições → Segurança: criar ou mudar a palavra-passe de eliminação. Botões de Repor, Apagar e Eliminar com relevo. Num aparelho novo, o fim da configuração diz só "Bem-vindo ao Portal". |
| 2.0 | 28/11/2026 | Transfer window, data-only delete | Transferir uma app abre uma janela com barra, %, velocidade e tempo, Pausar, Retomar e Cancelar; continua com a janela fechada; tocar na app volta a abri-la (não começa outra). Transferências: também o que chega (↓), com barra (apps, dados, PDFs). Versão ativa: a lista lê as versões do Drive na hora. "Apagar só os dados deste aparelho" (o programa fica). "Repor este aparelho" pede a palavra-passe de eliminação. "Este aparelho" mostra onde está o espaço. Corrigida a barra dos envios presa a 50%; a preparação dos ficheiros antigos mostra o progresso. Definições com a largura toda. |
| 1.9 | 28/11/2026 | Phase 4: apps on other devices | Fase 4: apps juntadas noutro aparelho aparecem em "No Drive, ainda não neste aparelho" (Transferir); versão nova no Drive aparece no cartão ("↓ versão N"); o Portal pergunta sempre. Versão ativa por aparelho (menu ⋯). Eliminar de vez (também no Drive) com palavra-passe de eliminação; lixo do Drive, 30 dias. App apagada do Drive: pergunta se a apaga do aparelho. Juntar uma app que já está no Drive nunca escreve por cima de uma versão. Desbloquear volta ao ecrã principal. PDFs abertos com o nome no histórico e guardados em memória durante a sessão. |
| 1.8 | 27/11/2026 | Phase 3: sync between devices | Fase 3: recebe do Drive só o que mudou noutros aparelhos (ao entrar, de 30 em 30 s, "Sincronizar agora"); as apps abertas veem as mudanças logo. Conflitos: fica o mais recente, com aviso. Browser: os dados vêm do Drive em cada sessão e os PDFs quando os abres; não ficam guardados. Instalado: guarda tudo. Aviso ao sair de uma app com alterações por enviar. Histórico das transferências. Versão nova: verifica a cada ação e de 5 em 5 min; aviso de 5 s, bloqueia e volta ao ecrã principal. Documentação: pasta "Guias - últimas versões". |
| 1.7 | 27/11/2026 | Fast update checks, tidy guides | O Portal pergunta ao GitHub de minuto a minuto (e antes de cada envio para o Drive) se há versão nova; quando há, bloqueia e recarrega sozinho para a instalar, sem enviar nada com a versão antiga. Documentação: barra de progresso visível; na pasta Guias fica só a versão mais recente de cada guia (as anteriores vão para "Versões antigas"); aceita guias soltos, numa pasta ou num .zip; não envia outra vez um guia que já lá está. Transferências: mostra quanto falta enviar no total. |
| 1.6 | 27/11/2026 | Strict updates, Documentation editing | Com internet e uma versão nova no GitHub, já não há "Continuar sem atualizar": entras com o PIN, mas as apps, a Documentação, as definições e os envios ficam parados até a versão nova estar instalada. Documentação: apagar (lixo do Drive, 30 dias), mudar o nome e juntar pastas inteiras. Transferências: sem linhas repetidas; o total conta tudo o que falta; velocidade dos últimos 20 s; os dados vão de seguida, sem esperar pela volta seguinte. |
| 1.5 | 27/11/2026 | App data drawer, Documentation, updates | Fase 2: as apps passam a guardar dados no Portal (a "gaveta" `window.claude`: base de dados, ficheiros como PDFs e descarregar), tal como no Claude, sem mudar nada nas apps. Os dados ficam no aparelho, funcionam sem internet e vão sozinhos para o Drive, só o que mudou (`apps/<app>/dados/`). Cada app tem o seu próprio `localStorage`. Nova secção Documentação, protegida pelo PIN, no Drive: cada versão nova do Portal arquiva-se lá sozinha. Com internet, um aparelho com uma versão antiga do Portal fica bloqueado até instalar a mais recente (`versao.json`). |
| 1.4 | 27/11/2026 | Single PIN, version folders, faster sync | PIN único para todos os aparelhos, guardado no Drive só como "resumo" (nunca o PIN). Num aparelho novo entras primeiro com Google e depois escreves o PIN que já usas. Cada versão de uma app fica na sua pasta (`versoes/v1`, `v2`…); a pasta antiga `programa` é arrumada sozinha. Os ficheiros que não mudaram são copiados no próprio Drive em vez de enviados outra vez, e até 3 ficheiros vão ao mesmo tempo. No browser (sem instalar) as apps só abrem com internet. Definições numa janela própria. Corrigido o aviso vermelho sem internet. Um endereço `/a/…` aberto fora do Portal leva ao Portal. |
| 1.3 | 26/11/2026 | Settings sections, transfers, history | Definições divididas por secções. Histórico de erros, avisos e informações, com filtro por datas, copiar e exportar. Transferências com progresso real, pausar, retomar e cancelar; um envio interrompido continua onde parou. Indicador Online / Sem internet que testa a ligação a sério. Barra "A atualizar o Portal" no ecrã do PIN. Contagem decrescente depois de 5 tentativas erradas. Temas escolhidos com botões; o Escuro passou a preto. Teclado do PIN mais visível. Editar o nome e a descrição das apps. "Juntar app" reconhece uma app que já existe e manda-te para "Atualizar"; "Atualizar" avisa se o ficheiro não parecer da mesma app. |
| 1.2 | 26/11/2026 | Themes, PIN dots and update checks | Temas; círculos do PIN do tamanho do PIN e entrada automática; a versão nova instala-se antes do PIN; verificação dos ficheiros; registo de erros. |
| 1.1 | 26/11/2026 | Fix Cancel button in Add app | O botão Cancelar da janela "Juntar app" voltou a fechar a janela. |
| 1.0 | 24/11/2026 | First release: the base Portal | Primeira versão: instalar, PIN, Google Drive, juntar, atualizar e abrir apps, sem internet. |

**Na fase 1 já funciona:**
- o Portal instala-se como app e funciona sem internet;
- desbloqueio com PIN ou palavra-passe;
- entrar com Google e criar a pasta `Portal/` no Drive;
- um PIN único para todos os aparelhos (desde a 1.4);
- juntar e atualizar apps (pasta, .zip ou só o `index.html`), com envio para o Drive, cada versão na sua pasta `versoes/vN/`;
- abrir as apps dentro do Portal.

**Na fase 2 (versão 1.5) passou a funcionar:**
- as apps guardam dados (a gaveta `window.claude`: `db`, `assets`, `downloads`), também sem internet;
- os dados vão sozinhos para o Drive, só o que mudou: `apps/<app>/dados/registos/<coleção>/<id>.json` e `apps/<app>/dados/ficheiros/<nome> (<id>).pdf`;
- já podes importar a tua **Cópia (.zip)** no Estúdio dentro do Portal;
- cada app tem o seu `localStorage`;
- a secção **Documentação** (ícone de documento no topo), atrás do PIN: juntar ficheiros e pastas, mudar o nome, apagar (desde a 1.6);
- com internet, o Portal não deixa usar uma versão antiga: entras com o PIN, mas o resto fica parado até atualizar (desde a 1.6, sem opção de continuar).

**Na fase 3 (versão 1.8) passou a funcionar:** os dados passam de um aparelho para os outros pelo Drive (só as diferenças), com conflitos resolvidos (fica o mais recente) e o histórico das transferências.

**Na fase 4 (versão 1.9) passou a funcionar:** as apps do Drive aparecem nos outros aparelhos e transferes as que quiseres; versões novas e versão ativa por aparelho; eliminar de vez com palavra-passe. **Na 2.0:** janela da transferência (pausar, retomar, cancelar), apagar só os dados, Repor com palavra-passe.

**Na fase 5 (versão 2.2) passou a funcionar:** o telemóvel-chave aprova os aparelhos novos (QR ou código de 5 minutos) e retira o acesso; eliminar de vez noutro aparelho passa por ele.

**Na fase 6 (versão 3.0) passou a funcionar:** código de recuperação (criado no telemóvel-chave) e cifra dos **registos** no Drive, escolhida app a app; os PDFs ficam sempre normais. PIN, palavra-passe de eliminação e telemóvel-chave perdido recuperam-se com o código. Aspeto novo e tamanho da letra (50–150%).

**Na 3.1 (fase 7, começada):** impressão digital (em cada aparelho, Definições → Segurança); email de recuperação escondido com código de 6 algarismos pelo Gmail; cifra só no telemóvel-chave, uma app de cada vez, convertida no próprio Drive; desligar a cifra pede o código; tema Grafite.

**Na 3.3:** o telemóvel-chave chama-se agora **master device**; correções nos aparelhos (mudar o nome, marca e modelo, tablet Android, Repor tira da lista, master não se repõe, Remover da lista).

**Ainda não funciona:** o resto dos acabamentos (fase 7), por exemplo a cifra dos dados guardados no aparelho. No browser sem instalar, os dados vêm do Drive em cada sessão e os PDFs quando os abres; não ficam guardados (só o que ainda não foi enviado e o programa das apps).

---

## A. Onde fica cada coisa

| Sítio | O que lá está | Quando mexes |
|---|---|---|
| **GitHub** (`<utilizador>.github.io`) | Só o Portal (estes ficheiros) | Só quando eu te der uma versão nova do Portal |
| **Google Drive** (`Portal/`) | O programa e os dados de cada app, cada app na sua pasta; a Documentação | Nunca à mão: o Portal trata de tudo |
| **Cada aparelho** | Uma cópia do Portal, das apps e dos dados | Nada: só abres o Portal |

Instalas **uma única app** em cada aparelho: o Portal. As tuas apps aparecem dentro dele.

## B. O que tens de ver — lista

**Agora, para testar a fase 1**
- [ ] Conta no GitHub
- [ ] Repositório `<utilizador>.github.io` com estes ficheiros e o GitHub Pages ligado (secção C)
- [ ] Abrir o Portal no PC e definir o PIN (podes escolher "Fazer isto mais tarde" no Google)
- [ ] Ter os ficheiros do Estúdio: o `index.html` e, se a tiveres, a pasta `ler/`
- [ ] Fazer os testes da secção E
- [ ] *(quando quiseres o Drive)* Verificação em 2 passos na conta Google
- [ ] *(quando quiseres o Drive)* Projeto na Google Cloud e ID do cliente no `config.js` (secção D)

**Mais tarde (não é preciso para testar)**
- [ ] Android e tablet: confirmar que têm bloqueio de ecrã (com isso, a cifra do telemóvel já está ligada)
- [ ] Fase 6: criar o código de recuperação no master device (Definições → Segurança), escrevê-lo ou imprimi-lo e guardá-lo num sítio seguro
- [ ] Fase 6: escolher as apps com os registos cifrados (no master device, uma de cada vez)
- [ ] 3.1: ligar a **Gmail API** e juntar a permissão `gmail.send` (secção D, passo 7) e definir o email de recuperação (Definições → Segurança)
- [ ] 3.1: ligar a impressão digital no telemóvel (Definições → Segurança)

## C. Pôr o Portal na internet (GitHub Pages)

> O repositório **tem de se chamar exatamente** `<o-teu-utilizador>.github.io`. Só assim o Portal fica na raiz do endereço, e precisa disso para as apps abrirem os ficheiros.

1. Entra em <https://github.com> (cria conta se não tiveres).
2. **New repository** → nome: `<o-teu-utilizador>.github.io` → **Public** → **Create repository**.
3. **uploading an existing file** → arrasta **o conteúdo** desta pasta (os ficheiros e as pastas `css`, `js`, `icons`, `vendor`; não a pasta de fora) → **Commit changes**.
4. **Settings → Pages** → *Source*: **Deploy from a branch** → **main** e **/ (root)** → **Save**.
5. Espera 1 ou 2 minutos. O Portal fica em `https://<o-teu-utilizador>.github.io`.

**Atualizar o Portal mais tarde:** arrastas os ficheiros novos para o repositório da mesma forma e fazes **Commit**. Os aparelhos apanham a versão nova sozinhos, ou em Definições → **Procurar atualização do Portal**.

## D. Ligar ao Google Drive (Google Cloud, grátis)

1. Confirma que a tua conta Google tem a **verificação em 2 passos** ligada.
2. Abre <https://console.cloud.google.com> → **Selecionar projeto → Novo projeto** → `Portal` → **Criar**.
3. **APIs e serviços → Biblioteca** → **Google Drive API** → **Ativar**.
4. **Google Auth Platform** (ou "Ecrã de consentimento OAuth") → **Começar**:
   - nome `Portal`, o teu email de apoio, público **Externo**;
   - em **Público-alvo → Utilizadores de teste**, junta o teu email;
   - em **Acesso a dados → Adicionar âmbitos**, escolhe `.../auth/drive.file`.
5. **Clientes → Criar cliente** → **Aplicação Web** → em **Origens JavaScript autorizadas**, põe `https://<o-teu-utilizador>.github.io` (sem `/` no fim) → **Criar** → copia o **ID do cliente**.
6. No GitHub: `config.js` → lápis → cola o ID entre as aspas de `googleClientId` → **Commit changes**.

7. **Email de recuperação (3.1), uma vez:** **APIs e serviços → Biblioteca** → **Gmail API** → **Ativar**; depois **Google Auth Platform → Acesso a dados → Adicionar ou remover âmbitos** → escreve `https://www.googleapis.com/auth/gmail.send` → **Adicionar à tabela → Atualizar → Guardar**. O Portal só pode **enviar** emails (o código para o email de recuperação), nunca os ler. Grátis, sem cartão.

Se o Google avisar que "a app não foi verificada", é normal, porque a app é tua: **Continuar**.

## E. Como testar a fase 2 (1.5)

1. **Atualizar:** envia para o GitHub os ficheiros da atualização 1.5 (incluindo o `versao.json`, novo). Ao abrir, o ecrã do PIN mostra "Portal 1.5".
2. **Bloqueio de versão antiga:** quando houver uma versão mais recente no GitHub e houver internet, entras com o PIN, mas aparece "É preciso atualizar o Portal" e tudo o resto fica parado até a versão nova estar instalada (botão "Atualizar agora").
3. **Importar os dados:** no Estúdio do Claude, **Cópia (.zip) → Exportar**. No Estúdio dentro do Portal, **Cópia (.zip) → Importar** esse .zip. Os PDFs e os dados aparecem e continuam lá depois de fechar e voltar a abrir.
4. **Drive:** o estado no topo mostra "↑ N por enviar" e depois "✓ Tudo na nuvem". No Drive aparece `apps/estudio-de-trompete/dados/registos/…` e `dados/ficheiros/…` com os nomes dos PDFs.
5. **Sem internet (Portal instalado):** abre um PDF da biblioteca. Muda alguma coisa: o estado mostra "↑ 1 por enviar"; com internet, envia-se sozinho.
6. **Documentação:** ícone de documento no topo → PIN → pastas Portal (versões), Guias, Regras e Decisões. Em Portal (versões) já está a "Portal 1.5". Junta as Regras e os guias nas pastas certas.

## E1. Como testar a fase 1

1. **Primeiro arranque (PC):** define o PIN e entra com Google (ou "Fazer isto mais tarde").
2. **Drive:** se ligaste, abre o Drive. Tem de lá estar `Portal/` com `portal.json`, `seguranca.json`, `apps/` e `aparelhos/`.
3. **Juntar o Estúdio:** **+ Juntar app** → **Escolher pasta** (ou **.zip ou index.html**) → **Juntar**. O nome vem sozinho.
4. **Estado no topo:** **A sincronizar…** e depois **✓ Tudo na nuvem**. No Drive aparece `apps/estudio-de-trompete/` com `app.json`, `versoes/v1/` e `dados/`.
5. **Abrir:** toca no cartão. O Estúdio abre e **← Início** volta.
6. **Instalar:** botão **Instalar** no topo do Portal (ou o ícone na barra de endereço).
7. **Sem internet:** desliga o Wi-Fi → abre o Portal **instalado** → PIN → abre o Estúdio. Tem de abrir. No browser (sem instalar) não abre: aparece um aviso.
8. **Por enviar:** sem internet, junta uma app qualquer. O estado mostra **↑ 1**. Liga o Wi-Fi: envia-se sozinha.
9. **Atualizar:** **⋯** no cartão → **Atualizar**. O cartão passa a "versão 2" e, no Drive, aparece `versoes/v2/` ao lado de `versoes/v1/`. Enquanto envia, a pasta chama-se `v2 (a enviar)`.
10. **PIN:** um PIN errado é recusado; depois de 5 erros, o Portal obriga a esperar.
11. **Atalho:** escreve `https://<…>.github.io/a/estudio-de-trompete/` na barra de endereço. Num aparelho onde a app ainda não existe, vai parar ao Portal (ecrã do PIN). Onde existe, abre-a depois do PIN.
12. **Telemóvel:** abre o endereço no Chrome → **Entrar com Google** → escreve **o mesmo PIN do PC** → **⋮ → Instalar app**. As apps do PC ainda não aparecem aqui (chegam na fase 4).

Se algo falhar, diz-me o número do teste e o que apareceu no ecrã.

## F. Decisões tomadas

| Assunto | Decisão |
|---|---|
| Onde fica o Portal | GitHub Pages, repositório `<utilizador>.github.io`. Só o Portal vai para lá. |
| Separação entre apps | **Por pasta:** cada app só recebe da gaveta a sua própria pasta `apps/<id>/`. O Portal cria e escolhe a pasta sozinho. Um único repositório. |
| PIN | **Um PIN único** para todos os aparelhos. No Drive fica só o "resumo" (`seguranca.json`), não o PIN. Mudar o PIN num aparelho muda-o em todos. |
| Acesso ao Google | Sem servidor. A autorização dura 1 hora; quando expira, um toque em **Ligar ao Drive** renova-a. |
| Sincronização (feita na 1.8) | Primeiro recebe, depois envia: ao entrar, de 30 em 30 s, ao voltar à janela e em "Sincronizar agora" (toque no estado). Só as diferenças (lista de alterações do Drive). Conflitos: fica o mais recente, com aviso no Histórico. Tudo fica no Histórico das transferências. |
| Apps novas ou atualizadas noutros aparelhos (feito na 1.9) | Aparecem em "No Drive, ainda não neste aparelho" (apps novas) e no cartão ("↓ versão N no Drive"). O Portal **pergunta sempre** antes de transferir. Cada aparelho escolhe a versão ativa (⋯ → Versão ativa). |
| Cifra (fase 6, 3.0; 3.1) | Escolhe-se **app a app** (Definições → Segurança), **só no master device** e **uma app de cada vez** (3.1): o master device converte no próprio Drive todos os registos da app (também de apps que não tem instaladas), mantendo a hora de cada registo; se parar a meio, continua da próxima vez. Borda vermelha enquanto converte, verde no fim. **Desligar pede o código de recuperação.** Só os **registos** ficam cifrados no Drive (AES-GCM 256, com a app, a coleção e o id do registo como dados associados); os **PDFs e outros ficheiros nunca** se cifram; os programas também não. Uma chave dos dados (com versões), criada no master device e fechada para cada aparelho aprovado (ECDH P-256 + HKDF + AES-GCM) em `Portal/chaves/<id>.key`. A escolha fica em `Portal/chaves/politica.json`. A chave muda ao retirar acesso e quando outro aparelho assume por o master device se ter perdido; as versões antigas continuam a abrir o que já estava cifrado. |
| Recuperação (fase 6, 3.0) | Código de recuperação de 24 caracteres (6 grupos), mostrado uma vez; imprimir, copiar ou "Enviar para um email…" (abre o programa de email; o endereço não se guarda). No Drive só fica a chave de recuperação fechada pelo código (PBKDF2, 310 000 voltas). Serve para: mudar o PIN (Esqueci-me), mudar a palavra-passe de eliminação, desligar a cifra, tornar outro aparelho o master device (só com o código, Q11). Criar outro código por cima pede o atual (ou um código por email) (3.1). Sem aparelhos aprovados e sem o código, os registos cifrados não se recuperam. |
| Email de recuperação (3.1) | Definido no master device (com o código de recuperação e confirmado com um código enviado para lá). Fica **cifrado** com a chave dos dados em `Portal/chaves/email.json` e não aparece em lado nenhum. Código de uso único: 6 algarismos, 10 minutos, 3 tentativas; no aparelho só fica o "resumo". Enviado pelo Gmail do Bruno (permissão `gmail.send`, pedida só quando é precisa). Serve para mudar o PIN, a palavra-passe de eliminação e criar outro código de recuperação. Não abre a chave dos dados. Authenticator: decidido não usar (o código muda a cada 30 s e, sem servidor, o segredo teria de ficar no Drive). |
| Impressão digital (fase 7, 3.1) | Em cada aparelho, opcional (Definições → Segurança). WebAuthn com o leitor do próprio aparelho (`userVerification: required`); o Portal guarda neste aparelho só a chave pública e confere a assinatura de um desafio novo a cada entrada. No ecrã do PIN pede logo o dedo; o PIN continua a funcionar. |
| Gaveta das apps (fase 2) | O Portal imita `window.claude.use("db" \| "assets" \| "downloads")`. Os dados ficam no aparelho e vão para o Drive, só o que mudou, poucos segundos depois. Cada app só vê os seus dados e o seu `localStorage`. |
| Versão do Portal desatualizada | Com internet, o Portal compara-se com o `versao.json` do GitHub a cada ação (abrir uma app, a Documentação, as definições, enviar para o Drive) e de 5 em 5 minutos (1.8). Quando há versão nova: aviso de 5 segundos, bloqueia e volta ao ecrã principal com a versão nova. Se houver uma mais recente: o PIN deixa entrar, mas as apps, a Documentação, as definições e os envios ficam parados até a versão nova estar instalada. Não há "continuar sem atualizar". Sem internet, entra normalmente. |
| Juntar e atualizar | Dois botões separados. "Juntar app" é só para apps novas: se a app já existir, avisa e manda-te para "⋯ → Atualizar". "Atualizar" avisa se o ficheiro não parecer da mesma app (tu confirmas). |
| Versões das apps | Ficam todas guardadas no Drive, cada uma na sua pasta `versoes/vN/`. |
| Aparelhos (fase 5, 2.2) | Master device escolhido em Definições → Este aparelho (com a palavra-passe de eliminação). Aparelho novo: QR e código de 6 caracteres, 5 minutos, uma vez; aprovação assinada pela chave do master device. Retirar acesso: o aparelho apaga o que tinha guardado. Master device perdido: outro aparelho aprovado assume só com o código de recuperação (3.0). No Drive: `Portal/aparelhos/`. |
| Remover uma app | "Apagar só os dados deste aparelho" (2.0): o programa fica, os dados continuam no Drive. "Apagar a app deste aparelho": programa e dados, só aqui. "Eliminar de vez" (1.9): pede o nome da app e a palavra-passe de eliminação (no Drive só o "resumo"); a pasta vai para o lixo do Drive (30 dias); os outros aparelhos perguntam se a apagam. Desde a 2.2, noutro aparelho é um pedido que o master device aprova. |
| Versão de cada app | Cada aparelho escolhe a versão ativa de cada app (normalmente a mais recente). |
| Versão do Portal | Uma só (a do GitHub). Para voltar atrás, envia-se outra vez a versão antiga para o GitHub. Não se escolhe a versão do Portal. As versões antigas ficam arquivadas na secção Documentação (fase 2). |
| Documentação (feito na 1.5–1.6) | Secção no Portal, atrás do PIN, guardada no Drive (`Portal/documentacao/`): Portal (versões), Guias, Regras, Decisões. Juntar ficheiros e pastas, mudar o nome, apagar (vai para o lixo do Drive, 30 dias). As 4 pastas principais não se apagam. Na pasta Guias, as pastas que juntas ficam como estão; o Portal mantém a pasta "Guias - últimas versões" com uma cópia (feita no próprio Drive) da versão mais recente de cada guia "N - Título (vX).pdf" (1.8). Arquivo automático: cada versão nova do Portal guarda-se sozinha em Portal (versões). |
| Dados de cada app (feito na 1.5) | Cada app tem o seu próprio `localStorage`, separado das outras. |
| Regras para apps | Ficam dentro do Portal, guardadas no teu Drive (não no GitHub), escondidas atrás de uma palavra-passe, para ver e descarregar (fase 2). |
| Temas e aspeto | Original, Grafite (3.1), Claro e Escuro, em Definições → Aspeto. Na 3.0: aspeto mais simples, logótipo novo (o arco). Na 3.1: logótipo em grafite e lima (o Bruno escolheu a variante 2); tamanho da letra de 50% a 150% **só no Portal** (as apps ficam como são), mudando o texto e os blocos sem encolher o ecrã (todos os tamanhos em `rem`). |
| Modos dos aparelhos | No browser (sem instalar): só com internet; os programas ficam em cache para abrir mais depressa, os dados não ficam guardados. Instalado no PC: guarda tudo no aparelho (a pasta à tua escolha fica para mais tarde, M6). Instalado no Android: guarda no telemóvel. Todas as transferências se veem e podem ser canceladas ou retomadas. |
| Formato das apps | Ficheiro "Regras para apps do Portal": juntar a cada chat de app. |
| Para mais tarde | Exportar tudo (B2). Não (decidido a 10/12): cifra dos dados guardados no aparelho (A6), pasta à escolha no PC instalado (M6), BitLocker no PC. |
| Definições (3.2) | Seis secções, por esta ordem: Aspeto, Transferências, Este aparelho (com os Aparelhos e Repor), Segurança (Google Drive no início, PIN, palavra-passe de eliminação com um só botão Criar/Mudar, impressão digital, bloqueio, cifra, código e email de recuperação), Histórico, Sobre. Textos curtos. |
| Ecrã do PIN (3.2) | Logótipo maior; sem ✓ (entra sozinho ao último algarismo); ⌫ à direita do 0; tecla do dedo à esquerda (se a impressão digital estiver ligada). O código de recuperação escreve-se com o travessão automático, no máximo 24 letras. |
| Aparelhos (3.3) | "Telemóvel-chave" passa a **master device** (qualquer aparelho; de preferência o que trazes contigo). Mudar o nome: o campo enche-se ao abrir e o botão mostra "A guardar…"; confirma no Drive e mostra o erro se falhar. Botões que esperam pelo Drive mostram "A …" e ficam parados. Nome automático com marca e modelo (Android, pelo browser), Windows 10/11; tablet Android em "site para computador" (ecrã tátil + Linux) conta como Tablet Android; nomes automáticos antigos atualizam-se sozinhos. **Repor este aparelho** tira-o da lista (ficha, estado e chave dos dados vão para o lixo do Drive). **O master device não se repõe** (botão desativado; "Esqueci-me → Repor" também avisa): primeiro passa-se a função. No master: **Remover da lista** para retirados, recusados e pedidos caducados. Leituras do Drive sem cache do browser; escrever um ficheiro do Portal deixa só uma cópia (repetidas vão para o lixo). A marca de um PC não aparece: os browsers não a dão. |
| Mudar o Portal para uma organização (3.3) | Decidido como fazer (quando o Bruno quiser): repositório novo `<org>.github.io` na organização, **mesmo projeto e mesmo ID do Google** (só se junta a origem nova às "Origens JavaScript autorizadas" e, no fim, tira-se a antiga). O Drive não muda. Em cada aparelho instala-se o Portal novo (os dados locais ficam presos ao endereço antigo); o master antigo aprova o primeiro aparelho novo com o código (não o QR) e passa-lhe o master device; os outros são aprovados pelo master novo. No fim: remover as entradas antigas, apagar o repositório antigo e a origem antiga. Ver "Extra - Um segundo Portal". |
| Segundo Portal (3.2) | O mesmo código noutra conta: organização grátis no GitHub (`<org>.github.io`), projeto Google Cloud na outra conta, `config.js` com o ID novo e `nome: "…"`. Google: no mesmo projeto (junta a origem nova e a outra conta como utilizador de teste; mesmo ID) ou num projeto novo na outra conta. Ver "Extra - Um segundo Portal". |

## G. Coisas a saber

- **Não mexas à mão na pasta `Portal` do Drive.** O Portal só vê o que ele próprio criou.
- **Esqueceste-te do PIN?** No ecrã do PIN: **Esqueci-me → Mudar o PIN com o código de recuperação** (3.0) ou **com um código por email** (3.1); o PIN novo vale em todos os aparelhos. Sem o código, só podes repor esse aparelho, e para voltar a entrar precisas do mesmo PIN. Repor um aparelho pede REPOR e a palavra-passe de eliminação.
- **Palavra-passe de eliminação:** pedida para Eliminar de vez, Repor este aparelho, escolher o master device e criar o código de recuperação; cria-se ou muda-se em Definições → Segurança (no Drive fica só o "resumo"). Esquecida: "Não sei a atual…" e o código de recuperação ou um código por email (3.1).
- **Repor e o master device (3.3):** o master device não se pode repor; passa primeiro a função a outro aparelho (Definições → Este aparelho). Repor noutro aparelho tira-o da lista dos aparelhos.
- **Ícone do Portal instalado:** depois da 3.0 e da 3.1, o ícone do ecrã principal pode demorar a mudar (o Android só o atualiza de vez em quando); dentro do Portal, o logótipo novo aparece logo.
- **"Pausar envios" só para os envios (decidido).** O aparelho continua a receber do Drive. Para testar um conflito, desliga a internet num dos aparelhos.
- **Espaço:** o browser só liberta de vez o espaço do que foi apagado quando o Portal deixa de estar aberto (fecha todas as janelas). Definições → Este aparelho mostra a conta.
- **Depois de atualizar para a 1.4, abre primeiro o PC:** o PIN do PC passa a ser o PIN único. Os outros aparelhos adotam-no a seguir.
- **Atualizar uma app:** só no Portal (no PC): **⋯ → Atualizar**. Não mexes no GitHub nem no Drive.

## Ficheiros

| Ficheiro | Para quê |
|---|---|
| `index.html`, `css/`, `icons/` | ecrãs do Portal |
| `config.js` | o ID do cliente Google e, opcional, o nome do Portal (`nome`) (o único ficheiro que mudas; nunca o substituas numa atualização) |
| `sw.js` | funcionar sem internet; serve as apps em `/a/<id>/…` |
| `404.html` | um endereço `/a/…` aberto fora do Portal leva ao Portal |
| `js/main.js` | ecrãs e lógica |
| `js/cofre.js` | PIN / palavra-passe (e o PIN único no Drive) |
| `js/drive.js` | Google Drive |
| `js/apps.js` | juntar, guardar e apagar apps; bibliotecas externas |
| `js/gaveta.js` | a gaveta `window.claude` que cada app recebe (fase 2) |
| `js/gavetabd.js` | a base de dados local onde as apps guardam os dados |
| `js/dados.js` | envia os dados das apps para o Drive |
| `js/sinc.js` | recebe do Drive os dados mudados noutros aparelhos (fase 3) |
| `js/loja.js` | apps que estão no Drive: transferir, versões, eliminar de vez (fase 4) |
| `js/aparelhos.js` | chave de cada aparelho, master device, aprovar e retirar acesso (fase 5) |
| `js/cifra.js` | chave dos dados, cifra dos registos, código de recuperação, email de recuperação (fase 6) |
| `js/correio.js` | código por email: enviar pelo Gmail (só `gmail.send`) e conferir (3.1) |
| `js/digital.js` | impressão digital (WebAuthn) (fase 7, 3.1) |
| `manifest.webmanifest` | nome, cores e ícones do Portal instalado |
| `versao.json` | a versão publicada (o Portal compara-se com ela para saber se está desatualizado) |
| `js/armazem.js` | base de dados local (IndexedDB) |
| `vendor/jszip.min.js` | abrir ficheiros .zip |
| `vendor/qrcode.js` | desenhar o QR do pedido de aprovação (biblioteca livre, licença MIT) |
