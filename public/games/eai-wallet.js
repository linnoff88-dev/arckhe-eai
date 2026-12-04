const EAI=function(){const x={wallet:"eai_wallet",progress:"eai_progress",inventory:"eai_inventory",stats:"eai_stats"},a={currency:{coin:{value:1,icon:"\u{1FA99}",name:"Moedas",color:"#CD7F32"},diamond:{value:100,icon:"\u{1F48E}",name:"Diamantes",color:"#00D4FF"},gold:{value:1e3,icon:"\u{1F947}",name:"Ouro",color:"#FFD700"}},multipliers:{perfect:{min:100,mult:3,label:"PERFEITO!"},excellent:{min:90,mult:2,label:"Excelente!"},normal:{min:0,mult:1,label:""}},gameTypes:{quiz:{baseReward:2,completionBonus:10},arcade:{baseReward:1,completionBonus:5},puzzle:{baseReward:3,completionBonus:15},memory:{baseReward:2,completionBonus:10}},penalties:{simple:1,grave:2,gameOver:5},timeBonus:{playMinutes:5,playReward:1,sessionMinutes:30,sessionReward:1}};function r(){try{const t=localStorage.getItem(x.wallet);if(t){const e=JSON.parse(t);return{coins:e.coins||0,diamonds:e.diamonds||0,gold:e.gold||0,totalEarned:e.totalEarned||{coins:0,diamonds:0,gold:0}}}}catch(t){}return{coins:0,diamonds:0,gold:0,totalEarned:{coins:0,diamonds:0,gold:0}}}function c(t){t.lastUpdated=new Date().toISOString(),localStorage.setItem(x.wallet,JSON.stringify(t))}function g(t){const e=r();return e.coins+=t,e.totalEarned.coins+=t,c(e),e}function F(t){const e=r();return e.coins<t?!1:(e.coins-=t,c(e),!0)}function w(t){const e=r();return e.diamonds+=t,e.totalEarned.diamonds+=t,c(e),e}function h(t){const e=r();return e.gold+=t,e.totalEarned.gold+=t,c(e),e}function M(t,e){return r()[t+"s"]>=e}function v(){const t=r();return t.coins+t.diamonds*a.currency.diamond.value+t.gold*a.currency.gold.value}function C(t){const{correct:e=0,total:n=1,gameType:o="quiz",includeCompletion:i=!0}=t,s=a.gameTypes[o]||a.gameTypes.quiz,u=e/n*100,$=n-e;let p=1,b="";u===100?(p=a.multipliers.perfect.mult,b=a.multipliers.perfect.label):u>=90&&(p=a.multipliers.excellent.mult,b=a.multipliers.excellent.label);const R=e*s.baseReward,k=i?s.completionBonus:0,G=(R+k)*p,z=$*a.penalties.simple,W=Math.max(0,G-z);return{correct:e,total:n,percentage:Math.round(u),multiplier:p,label:b,baseGain:R,completionBonus:k,penalty:z,total:W}}function L(t){const e=r();return e.coins=Math.max(0,e.coins-t),c(e),f(`-${t}`,"coins","penalty"),e}let l=null;function E(){return l||(l=document.createElement("div"),l.id="eai-toast-container",l.style.cssText=`
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    `,document.body.appendChild(l),l)}function f(t,e="coins",n="reward"){E();const o=a.currency[e==="coins"?"coin":e]||a.currency.coin,i=n!=="penalty",s=document.createElement("div");s.style.cssText=`
      background: ${i?"linear-gradient(135deg, #10B981, #059669)":"linear-gradient(135deg, #EF4444, #DC2626)"};
      color: white;
      padding: 8px 16px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
      animation: eaiToastIn 0.3s ease, eaiToastOut 0.3s ease 1.2s forwards;
      font-family: system-ui, sans-serif;
    `;const u=i?"+":"";s.innerHTML=`${o.icon} ${u}${t}`,l.appendChild(s),setTimeout(()=>s.remove(),1500)}function T(t,e=1,n="coins"){E();const o=a.currency[n==="coins"?"coin":n]||a.currency.coin,i=document.createElement("div");i.style.cssText=`
      background: linear-gradient(135deg, #10B981, #059669);
      color: white;
      padding: 10px 18px;
      border-radius: 14px;
      font-size: 1.1rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 20px rgba(16, 185, 129, 0.4);
      animation: eaiToastIn 0.3s ease, eaiToastOut 0.3s ease 1.7s forwards;
      font-family: system-ui, sans-serif;
    `;let s=`${o.icon} +${t}`;e>1&&(s+=` <span style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 6px; font-size: 0.85rem;">${e}x</span>`),i.innerHTML=s,l.appendChild(i),setTimeout(()=>i.remove(),2e3)}function S(){if(document.getElementById("eai-economy-styles"))return;const t=document.createElement("style");t.id="eai-economy-styles",t.textContent=`
      @keyframes eaiToastIn {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes eaiToastOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100px); opacity: 0; }
      }
    `,document.head.appendChild(t)}function y(t,e,n=!0){t==="coins"?g(e):t==="diamonds"?w(e):t==="gold"&&h(e),n&&f(e,t,"reward"),m()}function O(t){const e=C(t);return e.total>0&&(g(e.total),T(e.total,e.multiplier,"coins")),m(),e}function B(){S();const t=`
      .eai-chest-btn {
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #6C67BD, #D97706);
        border: 3px solid #92400E;
        border-radius: 14px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        transition: transform 0.2s, box-shadow 0.2s;
        z-index: 9998;
        animation: chestPulse 3s ease-in-out infinite;
      }
      .eai-chest-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(245, 158, 11, 0.5);
      }
      @keyframes chestPulse {
        0%, 100% { box-shadow: 0 4px 15px rgba(0,0,0,0.3); }
        50% { box-shadow: 0 4px 25px rgba(245, 158, 11, 0.5); }
      }

      .eai-chest-modal {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.8);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(8px);
      }
      .eai-chest-modal.show { display: flex; }

      .eai-chest-content {
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        border: 3px solid #6C67BD;
        border-radius: 20px;
        padding: 1.5rem;
        min-width: 300px;
        max-width: 90%;
        text-align: center;
        animation: modalIn 0.3s ease;
      }
      @keyframes modalIn {
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }

      .eai-chest-title {
        font-size: 1.5rem;
        color: #6C67BD;
        margin-bottom: 1.25rem;
        font-family: system-ui, sans-serif;
        font-weight: bold;
      }

      .eai-currency-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.75rem;
        margin-bottom: 1.25rem;
      }

      .eai-currency-item {
        background: rgba(255,255,255,0.05);
        border-radius: 12px;
        padding: 0.75rem 0.5rem;
        border: 2px solid transparent;
      }
      .eai-currency-icon { font-size: 1.75rem; display: block; margin-bottom: 0.25rem; }
      .eai-currency-value { font-size: 1.25rem; font-weight: bold; color: white; display: block; }
      .eai-currency-label { font-size: 0.7rem; color: #888; text-transform: uppercase; }

      .eai-currency-item.coins { border-color: #CD7F32; }
      .eai-currency-item.coins .eai-currency-value { color: #CD7F32; }
      .eai-currency-item.diamonds { border-color: #00D4FF; }
      .eai-currency-item.diamonds .eai-currency-value { color: #00D4FF; }
      .eai-currency-item.gold { border-color: #FFD700; }
      .eai-currency-item.gold .eai-currency-value { color: #FFD700; }

      .eai-total-section {
        background: linear-gradient(135deg, #6C67BD, #D97706);
        border-radius: 12px;
        padding: 0.75rem;
        margin-bottom: 1rem;
      }
      .eai-total-label { font-size: 0.8rem; color: rgba(255,255,255,0.8); }
      .eai-total-value { font-size: 1.5rem; font-weight: bold; color: white; }

      .eai-chest-close {
        background: rgba(255,255,255,0.15);
        border: none;
        color: white;
        padding: 0.6rem 1.5rem;
        border-radius: 8px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: background 0.2s;
        font-family: system-ui, sans-serif;
      }
      .eai-chest-close:hover { background: rgba(255,255,255,0.25); }
    `,e=document.createElement("style");e.textContent=t,document.head.appendChild(e);const n=document.createElement("button");n.className="eai-chest-btn",n.innerHTML="\u{1F381}",n.title="Ba\xFA do Tesouro",document.body.appendChild(n);const o=document.createElement("div");o.className="eai-chest-modal",o.innerHTML=`
      <div class="eai-chest-content">
        <div class="eai-chest-title">\u{1F3C6} Ba\xFA do Tesouro</div>
        <div class="eai-currency-grid">
          <div class="eai-currency-item coins">
            <span class="eai-currency-icon">\u{1FA99}</span>
            <span class="eai-currency-value" id="wallet-coins">0</span>
            <span class="eai-currency-label">Moedas</span>
          </div>
          <div class="eai-currency-item diamonds">
            <span class="eai-currency-icon">\u{1F48E}</span>
            <span class="eai-currency-value" id="wallet-diamonds">0</span>
            <span class="eai-currency-label">Diamantes</span>
          </div>
          <div class="eai-currency-item gold">
            <span class="eai-currency-icon">\u{1F947}</span>
            <span class="eai-currency-value" id="wallet-gold">0</span>
            <span class="eai-currency-label">Ouro</span>
          </div>
        </div>
        <div class="eai-total-section">
          <div class="eai-total-label">Valor Total</div>
          <div class="eai-total-value" id="wallet-total">0</div>
        </div>
        <button class="eai-chest-close">Fechar</button>
      </div>
    `,document.body.appendChild(o),n.addEventListener("click",()=>{m(),o.classList.add("show")}),o.addEventListener("click",i=>{(i.target===o||i.target.classList.contains("eai-chest-close"))&&o.classList.remove("show")})}function m(){const t=r(),e=document.getElementById("wallet-coins"),n=document.getElementById("wallet-diamonds"),o=document.getElementById("wallet-gold"),i=document.getElementById("wallet-total");e&&(e.textContent=t.coins.toLocaleString("pt-BR")),n&&(n.textContent=t.diamonds.toLocaleString("pt-BR")),o&&(o.textContent=t.gold.toLocaleString("pt-BR")),i&&(i.textContent=v().toLocaleString("pt-BR"))}let d=null,D=null,N=0;function I(){if(d)return;D=Date.now();let t=0,e=0;d=setInterval(()=>{const n=Math.floor((Date.now()-D)/6e4);n>0&&n%a.timeBonus.playMinutes===0&&n!==t&&(t=n,y("coins",a.timeBonus.playReward)),n>0&&n%a.timeBonus.sessionMinutes===0&&n!==e&&(e=n,y("diamonds",a.timeBonus.sessionReward))},6e4)}function _(){d&&(clearInterval(d),d=null)}function P(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{B(),I()}):(B(),I())}return P(),{getWallet:r,addCoins:g,removeCoins:F,addDiamonds:w,addGold:h,canAfford:M,getTotalInCoins:v,calculateReward:C,giveReward:y,giveGameReward:O,applyPenalty:L,showToast:f,showRewardWithMultiplier:T,updateWalletDisplay:m,CONFIG:a}}(),getWallet=EAI.getWallet,addCoins=EAI.addCoins,addDiamonds=EAI.addDiamonds,addGold=EAI.addGold,giveReward=EAI.giveReward,getTotalInCoins=EAI.getTotalInCoins;
