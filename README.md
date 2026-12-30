# Vanirya Legends — Modo Leve (Fundo Preto / Sem 3D)

Script JavaScript leve e **100% visual** para jogadores de **Vanirya Legends** que estão sofrendo com travamentos, queda de FPS, ventoinha no máximo ou alto uso de GPU/CPU após a mudança obrigatória para o palco 3D.

Ele remove a renderização 3D e as animações da arena (deixando **fundo preto limpo**), enquanto mantém **100% da interface do jogo funcionando normalmente**: barra de vida, HP do inimigo, progresso *Rumo ao Chefe*, skills, poções, mochila, mapas, Raid, Mercado, Ascensão, Santuário e chat.

---

## O que este script faz

- **Suspende o renderizador 3D/WebGL** usando a própria flag interna de economia do jogo (`data-native-minimized="true"`), que interrompe o loop de desenho 3D sem pausar o combate.
- **Deixa o fundo da arena preto** (`#080a10`), ocultando os canvases e imagens de cenário 3D.
- **Reduz os framebuffers dos canvases 3D para `1x1`**, aliviando imediatamente a GPU/VRAM.
- **Desativa todas as ~39 animações CSS contínuas do HUD** (`map-fragment`, brilhos/orbes de PvP, Trono e loot) e remove efeitos pesados (`backdrop-filter`, `filter`, `box-shadow`, `text-shadow`), que sozinhos chegam a consumir **70%–90% de GPU/compositor** em segundo plano.
- **Oculta números flutuantes de dano/XP** na arena *(opcional — configurável no topo do script)*.
- **Salva as opções gráficas mais leves** (`quality: low`, `fps: 30`) nas preferências locais do navegador.

---

## Opção 1: Usar pelo Console do Google Chrome (`F12`)

1. Abra o jogo normalmente em `https://vaniryalegends.com/jogar`.
2. Aperte **`F12`** (ou `Ctrl + Shift + J`) e clique na aba **Console**.
3. *(Dica)* Se a aba estiver cheia de mensagens do jogo, aperte **`Ctrl + L`** (ou clique no ícone `🚫` no topo esquerdo da Console) para limpar e facilitar achar o cursor **`>`** lá embaixo.
4. **Na primeira vez**, o Chrome exibe um aviso amarelo impedindo de colar código. Clique na frente do **`>`**, **digite no teclado** exatamente:
   ```text
   allow pasting
   ```
   e aperte **Enter**.
5. Copie todo o conteúdo do arquivo [`vanirya-modo-leve.js`](./vanirya-modo-leve.js), cole no Console (`Ctrl + V`) e aperte **Enter**.
6. Você verá a confirmação em verde:
   ```text
   [Vanirya Modo Leve] ATIVADO ✓
   ```

### Como desativar
- Digite `vaniryaLite(false)` no Console e aperte **Enter**, **ou**
- Simplesmente aperte **`F5`** para recarregar a página.

---

## Opção 2: Ativar em 1 clique (Favorito / Bookmarklet)

Como o Console limpa sempre que a página é recarregada (`F5`), você pode salvar o script como um **Favorito** na barra do Chrome para ligar/desligar com **1 clique**:

### Jeito mais rápido (`Ctrl + D`)
1. Aperte **`Ctrl + Shift + B`** para mostrar a barra de favoritos do Chrome (caso esteja oculta).
2. Aperte **`Ctrl + D`** (ou clique na estrelinha `☆` no final da barra de endereço).
3. Na janelinha que abrir, clique no botão **`Mais...`** (embaixo à esquerda).
4. Em **Nome**, coloque: `Vanirya Modo Leve`
5. Em **URL**, apague o endereço atual, cole a linha inteira abaixo e clique em **Salvar**.

### Alternativa pelo Gerenciador de Favoritos (`Ctrl + Shift + O`)
1. Aperte **`Ctrl + Shift + O`** para abrir o Gerenciador de Favoritos.
2. Clique nos **3 pontinhos (`⋮`)** no canto superior direito → **Adicionar novo favorito**.
3. Coloque o **Nome** `Vanirya Modo Leve`, cole a linha abaixo em **URL** e clique em **Salvar**.

> *(Você também pode clicar com o botão direito direto na barra de favoritos → **Adicionar página...**)*

```javascript
javascript:(()=>{if(window.vaniryaLite){window.vaniryaLite(!window.__vaniryaLiteAtivo);return;}const S='vanirya-modo-leve-css';const on=()=>{try{localStorage.setItem('vanirya:combat-graphics:v1','{"quality":"low","fps":30}');localStorage.setItem('castle-graphics','low');}catch(_){}window.__vaniryaLiteAtivo=true;const run=()=>{if(!window.__vaniryaLiteAtivo)return;document.documentElement.dataset.nativeMinimized='true';if(!document.getElementById(S)){const st=document.createElement('style');st.id=S;st.textContent='div[data-combat-view="3d"],.mini-arena-scene{background:#080a10!important}div[data-combat-view="3d"] canvas,div[data-combat-view="3d"] img,.mini-arena-scene>canvas,div[data-combat-view="3d"]~div.pointer-events-none{display:none!important;width:1px!important;height:1px!important}*,*::before,*::after{animation:none!important;animation-duration:0s!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important;box-shadow:none!important;text-shadow:none!important}';(document.head||document.documentElement).appendChild(st);}document.querySelectorAll('div[data-combat-view="3d"] canvas,.mini-arena-scene>canvas').forEach(c=>{if(c.width>1||c.height>1){try{c.width=1;c.height=1;}catch(_){}}});};run();clearInterval(window.__vaniryaLiteTimer);window.__vaniryaLiteTimer=setInterval(run,2500);window.dispatchEvent(new Event('vanirya:arena-window'));};const off=()=>{window.__vaniryaLiteAtivo=false;clearInterval(window.__vaniryaLiteTimer);delete document.documentElement.dataset.nativeMinimized;document.getElementById(S)?.remove();window.dispatchEvent(new Event('vanirya:arena-window'));};window.vaniryaLite=v=>v?on():off();on();})();
```

- **1º clique:** ativa o modo leve (fundo preto).
- **2º clique:** desativa e volta ao normal.

---

## Personalização rápida

No início do arquivo [`vanirya-modo-leve.js`](./vanirya-modo-leve.js), você pode ajustar:

```javascript
const OPCOES = {
  corFundo: '#080a10', // Ex.: '#000000' para preto absoluto
  ocultarDanos: true,  // Mude para false se quiser continuar vendo os números de dano/XP
};
```

---

## Transparência e Segurança

- **Somente visual (client-side):** este script **não** clica em nada, **não** automatiza jogabilidade, **não** altera dano/velocidade/drops e **não** envia nenhuma requisição extra ao servidor. O combate do Vanirya Legends é autoritativo no servidor.
- **Código aberto e legível:** todo o código tem cerca de 100 linhas e pode ser auditado antes de colar no navegador.
- **Sobre GPU/CPU vs RAM:** o script reduz drasticamente o uso de **GPU, CPU e travamentos** de forma imediata. Como ele roda depois que a página já carregou, parte da memória RAM dos modelos 3D iniciais ainda pode permanecer alocada até o navegador liberar memória (garbage collection).
- **Compatibilidade:** testado no Google Chrome em `vaniryalegends.com/jogar`. Caso futuras atualizações do jogo mudem nomes de seletores CSS da arena, o script pode precisar de pequenos ajustes.

---

## Licença

Uso livre para a comunidade (MIT). Sinta-se à vontade para abrir *issues* ou sugerir melhorias!
