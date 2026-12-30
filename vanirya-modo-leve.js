/**
 * Vanirya Legends — Modo Leve (Fundo Preto / Sem Animações 3D)
 *
 * 100% visual (client-side):
 * - Não automatiza ações nem cliques
 * - Não altera dano, velocidade, drops ou lógica de combate
 * - Não envia nenhuma requisição extra ao servidor
 *
 * Como usar:
 *  1. Abra o jogo em https://vaniryalegends.com/jogar
 *  2. Aperte F12 e clique na aba "Console"
 *  3. (1ª vez no Chrome) Se o navegador bloquear colar, digite: allow pasting e aperte Enter
 *  4. Cole todo este código no Console e aperte Enter
 *
 * Comandos disponíveis após ativar:
 *  - vaniryaLite(false)  -> desativa e retorna ao 3D normal (ou simplesmente dê F5)
 *  - vaniryaLite(true)   -> ativa novamente
 */
(() => {
  const OPCOES = {
    corFundo: '#080a10', // Cor do fundo da arena (ex.: '#000000' para preto absoluto)
    ocultarDanos: true,  // true = oculta números flutuantes de dano/XP | false = mantém visíveis
  };

  const STYLE_ID = 'vanirya-modo-leve-css';

  function ativar() {
    // 1. Salva as configurações gráficas mais leves oficiais do próprio jogo
    try {
      localStorage.setItem('vanirya:combat-graphics:v1', JSON.stringify({ quality: 'low', fps: 30 }));
      localStorage.setItem('castle-graphics', 'low');
    } catch (_) {}

    // 2. Flag nativa do renderizador do jogo: suspende o loop 3D/WebGL/VFX
    //    sem pausar o combate (que é processado no servidor) nem esconder o HUD
    window.__vaniryaLiteAtivo = true;
    const aplicarFlag = () => {
      if (!window.__vaniryaLiteAtivo) return;
      if (document.documentElement.dataset.nativeMinimized !== 'true') {
        document.documentElement.dataset.nativeMinimized = 'true';
      }
    };
    aplicarFlag();

    // 3. CSS: fundo sólido na arena, oculta canvases/imagens 3D e remove efeitos de blur pesados
    const aplicarCss = () => {
      if (!window.__vaniryaLiteAtivo) return;
      let st = document.getElementById(STYLE_ID);
      if (!st) {
        st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = `
          div[data-combat-view="3d"],
          .mini-arena-scene {
            background: ${OPCOES.corFundo} !important;
          }
          div[data-combat-view="3d"] canvas,
          div[data-combat-view="3d"] img,
          .mini-arena-scene > canvas {
            display: none !important;
            visibility: hidden !important;
            width: 1px !important;
            height: 1px !important;
          }
          ${OPCOES.ocultarDanos ? `
          div[data-combat-view="3d"] ~ div.pointer-events-none {
            display: none !important;
          }` : ''}
          *, *::before, *::after {
            animation: none !important;
            animation-duration: 0s !important;
            transition: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            filter: none !important;
            box-shadow: none !important;
            text-shadow: none !important;
          }
        `;
        (document.head || document.documentElement).appendChild(st);
      }
    };
    aplicarCss();

    // 4. Reduz os framebuffers dos canvases 3D para 1x1 (libera VRAM/GPU imediatamente)
    const encolherCanvases = () => {
      if (!window.__vaniryaLiteAtivo) return;
      const alvos = document.querySelectorAll('div[data-combat-view="3d"] canvas, .mini-arena-scene > canvas');
      for (const cv of alvos) {
        if (cv.width > 1 || cv.height > 1) {
          try {
            cv.width = 1;
            cv.height = 1;
          } catch (_) {}
        }
      }
    };
    encolherCanvases();

    // 5. Reaplica se o jogo recriar o palco ao trocar de mapa, Raid ou evento
    if (window.__vaniryaLiteTimer) clearInterval(window.__vaniryaLiteTimer);
    window.__vaniryaLiteTimer = setInterval(() => {
      if (!window.__vaniryaLiteAtivo) return;
      aplicarFlag();
      aplicarCss();
      encolherCanvases();
    }, 2500);

    try {
      window.dispatchEvent(new Event('vanirya:arena-window'));
    } catch (_) {}

    console.log(
      '%c[Vanirya Modo Leve] ATIVADO ✓ (use vaniryaLite(false) ou aperte F5 para voltar ao normal)',
      'color:#4ade80;font-weight:bold;'
    );
  }

  function desativar() {
    window.__vaniryaLiteAtivo = false;
    if (window.__vaniryaLiteTimer) {
      clearInterval(window.__vaniryaLiteTimer);
      window.__vaniryaLiteTimer = null;
    }
    delete document.documentElement.dataset.nativeMinimized;
    const st = document.getElementById(STYLE_ID);
    if (st) st.remove();
    try {
      window.dispatchEvent(new Event('vanirya:arena-window'));
    } catch (_) {}
    console.log(
      '%c[Vanirya Modo Leve] DESATIVADO (dê F5 se o palco 3D precisar redimensionar)',
      'color:#facc15;font-weight:bold;'
    );
  }

  window.vaniryaLite = (ligar = true) => (ligar ? ativar() : desativar());
  ativar();
})();
