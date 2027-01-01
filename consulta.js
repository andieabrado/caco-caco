// Modo consulta: uma cópia dos dados do app completo, só para ver, guardada neste aparelho.
// Não grava registros e não envia nada. Tudo o que registra ou usa IA fica no app completo.
{
  const CHAVE = 'caco-consulta', LISTAS = ['main', 'meals', 'days', 'workouts', 'checkins', 'photos', 'shape', 'tests'];
  const APP = 'https://claude.ai/artifact/FgBTGeAue5jPgyrm4emipf';
  // Ações que só mostram coisas na tela
  const pode = ['close', 'go', 'settings', 'day', 'pickday', 'seework', 'muscle', 'flip', 'quad', 'cal', 'dayinfo', 'jump', 'ev', 'per', 'jplay', 'dim', 'fbdia', 'macros', 'vermacros', 'science', 'shop', 'help', 'lesson', 'lstep'];
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  let guardado = null; try { guardado = JSON.parse(localStorage.getItem(CHAVE)); } catch {}
  const dados = guardado?.s || {}, quando = () => new Date(guardado.at).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const abrir = t => `<a class="btn p rede" target="_blank" rel="noopener" href="${APP}">${t}</a>`;
  const manual = `<div class="manual" hidden><label>Segure o dedo no campo e toque em Colar<textarea rows="3" class="cqt" autocomplete="off" spellcheck="false"></textarea></label></div><p class="cqe" role="status"></p>`;
  const colar = t => `<button type="button" data-cq="colar">${t}</button>${manual}`;
  const passos = '<p><b>1.</b> No app completo, na tela Hoje, toque em Levar para o offline.</p><p><b>2.</b> Volte aqui e toque em Colar meus dados.</p>';

  function limpa(txt) {
    let o; try { o = JSON.parse(txt); } catch { return null; }
    if (!obj(o) || !obj(o.main) || !o.main.profile?.kg) return null;
    const s = Object.fromEntries(LISTAS.map(l => [l, obj(o[l]) ? o[l] : {}]));
    for (const k of ['chat-milo', 'erro', 'sync']) delete s.main[k];
    // As fotos moram no Claude e não vêm na cópia
    s.photos = {}; s.shape = {}; for (const c of Object.values(s.checkins)) if (obj(c)) delete c.ph;
    return s;
  }
  function usar(txt, onde) {
    const er = onde.querySelector('.cqe'), s = limpa(txt);
    if (!s) { er.textContent = 'Não achei seus dados copiados. No app completo, na tela Hoje, toque em Levar para o offline e volte aqui.'; return; }
    try { localStorage.setItem(CHAVE, JSON.stringify({ at: Date.now(), s })); } catch { er.textContent = 'O aparelho não deixou guardar os dados.'; return; }
    location.reload();
  }
  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-cq]'); if (!b) return; const onde = b.closest('.cq');
    if (b.dataset.cq === 'colar') { try { usar(await navigator.clipboard.readText(), onde); } catch { onde.querySelector('.manual').hidden = false; onde.querySelector('textarea').focus(); } }
    if (b.dataset.cq === 'apagar') { if (b.dataset.certo) { localStorage.removeItem(CHAVE); location.reload(); } else { b.dataset.certo = 1; b.textContent = 'Toque de novo para apagar'; } }
  });
  document.addEventListener('input', ev => { if (ev.target.matches('.cqt') && ev.target.value.length > 20) usar(ev.target.value, ev.target.closest('.cq')); });

  window.CONSULTA = {
    dados, pode,
    completo: () => { const t = document.getElementById('toast'); t.textContent = 'Para registrar, abra o app completo.'; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2800); },
    barra: () => `<section><div class="box cq"><div><b>${navigator.onLine ? 'Consulta' : 'Sem internet, consultando'}</b><br><small>Dados copiados em ${quando()}</small></div><div class="g2">${abrir('Abrir completo')}<button type="button" data-cq="colar">Atualizar dados</button></div>${manual}</div></section>`,
    inicio: () => `<section class="stack cq"><h1>Consulta offline</h1><p>Aqui você vê seus treinos, refeições e evolução, mesmo sem internet. Para registrar e conversar com o Caco Caco, use o app completo.</p>${abrir('Abrir app completo')}${passos}${colar('Colar meus dados')}<small>A cópia fica só neste aparelho.</small></section>`,
    ajustes: () => `<div class="stack cq"><p>Dados copiados em <b>${quando()}</b>. O que você registrar depois disso só aparece aqui quando copiar de novo.</p>${abrir('Abrir app completo')}${passos}${colar('Colar meus dados')}<p class="mut">Fotos e a conversa com o Caco Caco ficam só no app completo.</p><button type="button" class="t" data-cq="apagar">Apagar a cópia deste aparelho</button></div>`
  };
  const st = document.createElement('style'); st.textContent = `[data-a]${pode.map(a => `:not([data-a=${a}])`).join('')}{display:none!important}`; document.head.append(st);
  // Some com as seções que só tinham botões de registrar
  const vazia = x => { const c = x.cloneNode(true); c.querySelector('summary')?.remove(); c.querySelectorAll('[data-a],label.pick').forEach(y => { if (!pode.includes(y.dataset.a)) y.remove(); }); return !c.textContent.trim() && !c.querySelector('svg,input'); };
  const view = document.getElementById('view'); new MutationObserver(() => view.querySelectorAll('details').forEach(x => { if (vazia(x)) x.hidden = true; })).observe(view, { childList: true });
  const rede = () => document.body.classList.toggle('sem-rede', !navigator.onLine); rede(); addEventListener('online', rede); addEventListener('offline', rede);

  // Com internet, abre direto o app completo. Só ao abrir o ícone ou depois de um minuto fora:
  // quem volta do app completo para atualizar os dados fica na consulta.
  const PAUSA = 6e4; let indo = 0, saiu = 0;
  // Recarregar (depois de colar) ou voltar não conta como abrir; recarregar por versão nova conta
  const abriu = () => { let v = ''; try { v = sessionStorage.getItem('caco-nova'); sessionStorage.removeItem('caco-nova'); } catch {} return v || !['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type); };
  async function temRede() {
    if (!navigator.onLine) return false; const c = new AbortController(), t = setTimeout(() => c.abort(), 2500);
    try { return (await fetch('sw.js', { method: 'HEAD', cache: 'no-store', signal: c.signal })).ok; } catch { return false; } finally { clearTimeout(t); }
  }
  async function direto(espera = 0) {
    if (indo) return; indo = 1;
    if (!await temRede() || document.hidden) { indo = 0; return; }
    const o = document.createElement('div'); o.id = 'indo'; o.setAttribute('role', 'status');
    o.innerHTML = '<svg viewBox="0 0 64 65" aria-hidden="true"><use href="#cara"/></svg><b>Abrindo o Caco Caco completo…</b><a class="btn p" target="_blank" rel="noopener" href="' + APP + '" hidden>Toque para abrir</a><button type="button">Ficar na consulta</button>';
    document.body.append(o);
    // Se o celular barrar a ida automática, sobra um botão que abre com um toque
    const t = setTimeout(() => { location.href = APP; setTimeout(() => { o.querySelector('a').hidden = false; o.querySelector('b').textContent = 'Não abriu sozinho?'; }, 1500); }, espera), fim = () => { clearTimeout(t); o.remove(); indo = 0; };
    o.querySelector('a').onclick = () => setTimeout(fim, 500); addEventListener('pageshow', x => x.persisted && fim(), { once: true });
    const volta = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', volta); fim(); } }; document.addEventListener('visibilitychange', volta);
    o.querySelector('button').onclick = fim;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) saiu = Date.now(); else if (saiu && Date.now() - saiu > PAUSA) direto(1200); });
  if (abriu()) direto();

  // Guarda o app para abrir sem internet e troca pela versão nova ao reabrir
  if (navigator.serviceWorker?.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (performance.now() > 15000 || document.querySelector('dialog[open]')) return; try { sessionStorage.setItem('caco-nova', '1'); } catch {} location.reload(); }, { once: true });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(r => { document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && r.update().catch(() => {})); }).catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
}
