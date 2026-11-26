/* Conversa com o servidor. Em localhost usa o simulador (pasta dev, que não é publicada). */
(function () {
  let sim = null;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]real\b/.test(location.search)) {
    try { const x = new XMLHttpRequest(); x.open('GET', '../dev/sim.js', false); x.send(); if (x.status === 200) { (0, eval)(x.responseText); sim = window.SIM; } } catch (e) { console.warn(e); }
  }
  window.api = async function (acao, dados) {
    let j;
    if (sim) { await new Promise(r => setTimeout(r, 150)); j = sim(acao, dados || {}); }
    else {
      if (!window.CALC_API) throw new Error('O servidor ainda não foi ligado.');
      let r;
      try { r = await fetch(window.CALC_API, { method: 'POST', body: JSON.stringify(Object.assign({ acao: acao }, dados || {})) }); }
      catch (e) { throw new Error('Sem conexão com o servidor. Confira a internet e tente de novo.'); }
      try { j = await r.json(); } catch (e) { throw new Error('O servidor respondeu de um jeito inesperado. Tente de novo em instantes.'); }
    }
    if (!j.ok) { const e = new Error(j.erro === 'SESSAO' ? 'Sua sessão terminou. Entre de novo.' : j.erro); e.sessao = j.erro === 'SESSAO'; throw e; }
    return j.r;
  };
})();
