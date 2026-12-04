(function(){const s=document.createElement("style");s.textContent=`
        .eai-top-bar {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            height: 45px;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 15px;
            z-index: 9999;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .eai-top-bar a {
            text-decoration: none;
            transition: all 0.3s;
        }

        .eai-top-links {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .eai-link {
            display: flex;
            align-items: center;
            gap: 8px;
            color: white;
            font-weight: bold;
            font-size: 0.95rem;
            padding: 6px 12px;
            border-radius: 20px;
            background: rgba(255,255,255,0.1);
        }

        .eai-link:hover {
            background: rgba(255,255,255,0.2);
            transform: scale(1.05);
        }

        .eai-link-ARCKH\xC9 {
            background: linear-gradient(135deg, #06B6D4, #0891B2);
        }

        .eai-link-ARCKH\xC9:hover {
            background: linear-gradient(135deg, #22D3EE, #06B6D4);
        }

        .eai-link-home {
            background: linear-gradient(135deg, #8B5CF6, #7C3AED);
        }

        .eai-link-home:hover {
            background: linear-gradient(135deg, #A78BFA, #8B5CF6);
        }

        .eai-link img, .eai-link svg {
            width: 20px;
            height: 20px;
        }

        .eai-play-count {
            display: flex;
            align-items: center;
            gap: 6px;
            background: linear-gradient(135deg, #6366F1, #8B5CF6);
            color: white;
            padding: 6px 14px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 0.85rem;
        }

        .eai-play-count .count {
            font-size: 0.95rem;
        }

        .eai-right-section {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .eai-share-btn {
            display: flex;
            align-items: center;
            gap: 6px;
            background: linear-gradient(135deg, #10B981, #059669);
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.3s;
        }

        .eai-share-btn:hover {
            background: linear-gradient(135deg, #34D399, #10B981);
            transform: scale(1.05);
        }

        .eai-share-menu {
            position: absolute;
            top: 50px;
            right: 15px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 5px 25px rgba(0,0,0,0.2);
            padding: 10px;
            display: none;
            min-width: 200px;
            z-index: 10000;
        }

        .eai-share-menu.show {
            display: block;
            animation: eai-fade-in 0.2s ease;
        }

        @keyframes eai-fade-in {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .eai-share-option {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 12px;
            border-radius: 8px;
            color: #333;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s;
        }

        .eai-share-option:hover {
            background: #f0f0f0;
        }

        .eai-share-option span.icon {
            font-size: 1.2rem;
        }

        .eai-share-copied {
            position: fixed;
            top: 60px;
            right: 20px;
            background: #10B981;
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            font-weight: bold;
            display: none;
            z-index: 10001;
            animation: eai-fade-in 0.3s ease;
        }

        /* Adjust body padding to account for header */
        body {
            padding-top: 50px !important;
        }

        /* Mobile responsive */
        @media (max-width: 600px) {
            .eai-top-bar {
                height: 40px;
                padding: 0 10px;
            }

            .eai-link {
                font-size: 0.8rem;
                padding: 5px 10px;
            }

            .eai-link span.text {
                display: none;
            }

            .eai-share-btn span.text {
                display: none;
            }

            .eai-top-links {
                gap: 10px;
            }

            body {
                padding-top: 45px !important;
            }
        }
    `,document.head.appendChild(s);const o=document.createElement("div");o.className="eai-top-bar",o.innerHTML=`
        <div class="eai-top-links">
            <a href="https://ARCKH\xC9 AI" target="_blank" class="eai-link eai-link-ARCKH\xC9">
                <span style="font-size: 1.1rem;">\u{1F30A}</span>
                <span class="text">ARCKH\xC9 AI</span>
            </a>
            <a href="https://eai.ARCKH\xC9 AI/" class="eai-link eai-link-home">
                <span style="font-size: 1.1rem;">\u{1F3AE}</span>
                <span class="text">EAI Games</span>
            </a>
        </div>
        <div class="eai-right-section">
            <div class="eai-play-count" id="eai-header-count">
                <span style="font-size: 1rem;">\u{1F3AE}</span>
                <span class="count" id="eai-header-count-value">--</span>
            </div>
            <div style="position: relative;">
                <button class="eai-share-btn" onclick="toggleShareMenu()">
                    <span style="font-size: 1.1rem;">\u{1F4E4}</span>
                    <span class="text">Compartilhar</span>
                </button>
                <div class="eai-share-menu" id="eai-share-menu">
                <div class="eai-share-option" onclick="shareWhatsApp()">
                    <span class="icon">\u{1F4AC}</span>
                    <span>WhatsApp</span>
                </div>
                <div class="eai-share-option" onclick="shareFacebook()">
                    <span class="icon">\u{1F4D8}</span>
                    <span>Facebook</span>
                </div>
                <div class="eai-share-option" onclick="shareTwitter()">
                    <span class="icon">\u{1F426}</span>
                    <span>Twitter / X</span>
                </div>
                <div class="eai-share-option" onclick="shareTelegram()">
                    <span class="icon">\u2708\uFE0F</span>
                    <span>Telegram</span>
                </div>
                <div class="eai-share-option" onclick="copyLink()">
                    <span class="icon">\u{1F517}</span>
                    <span>Copiar Link</span>
                </div>
                </div>
            </div>
        </div>
        <div class="eai-share-copied" id="eai-copied-msg">\u2713 Link copiado!</div>
    `,document.body.insertBefore(o,document.body.firstChild);function n(){const e=document.title||"EAI Games",a=window.location.href,i=`\u{1F3AE} Jogue ${e} no EAI Games! Divers\xEAo e aprendizado para toda a fam\xEDlia.`;return{title:e,url:a,text:i}}window.toggleShareMenu=function(){const e=document.getElementById("eai-share-menu");e.classList.toggle("show"),setTimeout(()=>{document.addEventListener("click",function a(i){!i.target.closest(".eai-share-btn")&&!i.target.closest(".eai-share-menu")&&(e.classList.remove("show"),document.removeEventListener("click",a))})},10)},window.shareWhatsApp=function(){const{text:e,url:a}=n();window.open(`https://wa.me/?text=${encodeURIComponent(e+`

`+a)}`,"_blank"),t()},window.shareFacebook=function(){const{url:e}=n();window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`,"_blank"),t()},window.shareTwitter=function(){const{text:e,url:a}=n();window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}&url=${encodeURIComponent(a)}`,"_blank"),t()},window.shareTelegram=function(){const{text:e,url:a}=n();window.open(`https://t.me/share/url?url=${encodeURIComponent(a)}&text=${encodeURIComponent(e)}`,"_blank"),t()},window.copyLink=function(){const{url:e}=n();navigator.clipboard.writeText(e).then(()=>{const a=document.getElementById("eai-copied-msg");a.style.display="block",setTimeout(()=>{a.style.display="none"},2e3)}),t()};function t(){document.getElementById("eai-share-menu").classList.remove("show")}if(navigator.share){const e=document.querySelector(".eai-share-btn");e.onclick=async function(){const{title:a,text:i,url:r}=n();try{await navigator.share({title:a,text:i,url:r})}catch(p){toggleShareMenu()}}}})();
