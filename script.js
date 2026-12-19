const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Menüyü aç");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
// Play the brand intro once per browser tab; visitors can skip at any time.
const intro = document.querySelector("#brand-intro");
const introVideo = document.querySelector("#intro-video");
const introSkip = document.querySelector("#intro-skip");
if (intro && introVideo && introSkip) {
  const closeIntro = () => {
    if (intro.classList.contains("is-leaving")) return;
    intro.classList.add("is-leaving");
    document.body.classList.remove("intro-active");
    try { sessionStorage.setItem("kodtrend-intro-seen", "1"); } catch (_) {}
    window.setTimeout(() => intro.remove(), 700);
    introVideo.pause();
  };
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem("kodtrend-intro-seen") === "1"; } catch (_) {}
  if (alreadySeen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    intro.remove();
  } else {
    document.body.classList.add("intro-active");
    introSkip.addEventListener("click", closeIntro);
    introVideo.addEventListener("ended", closeIntro, { once: true });
    introVideo.addEventListener("error", closeIntro, { once: true });
    window.setTimeout(() => {
      if (intro.isConnected && !intro.classList.contains("is-leaving") && introVideo.paused) closeIntro();
    }, 5000);
    const playAttempt = introVideo.play();
    if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(closeIntro);
  }
}


// Kodtrend proje başvuru penceresi — statik sitede talep özeti hazırlar.
(() => {
  const triggerSelector = 'a';
  const modalMarkup = `
    <dialog class="project-dialog" id="project-dialog" aria-labelledby="project-dialog-title">
      <div class="project-dialog-head">
        <div><span class="project-kicker">İLK ADIMI BİRLİKTE ATALIM</span><h2 id="project-dialog-title">Projenizi konuşalım.</h2><p>Fikrinizi anlatın; ihtiyacınızı ve birlikte neler yapabileceğimizi netleştirelim.</p></div>
        <button class="project-close" type="button" aria-label="Formu kapat">×</button>
      </div>
      <form id="project-form" class="project-form">
        <div class="project-fields">
          <label>Adınız / Firma adınız<input name="name" autocomplete="name" required placeholder="Adınız veya şirketiniz"></label>
          <label>E-posta adresiniz<input name="email" type="email" autocomplete="email" required placeholder="ornek@firma.com"></label>
          <label>Proje başlığı<input name="project" required placeholder="Projenizi kısaca adlandırın"></label>
          <label>Proje türü<select name="type" required><option value="">Seçiniz</option><option>Web sitesi / E-ticaret</option><option>Özel yazılım / SaaS</option><option>Yapay zekâ / Otomasyon</option><option>Mobil uygulama</option><option>Dijital pazarlama</option><option>Entegrasyon</option><option>Henüz emin değilim</option></select></label>
          <label class="field-wide">Projeniz nedir, neyi çözmek istiyor?<textarea name="description" rows="3" required placeholder="Fikrinizi, hedef kitlenizi ve çözmek istediğiniz problemi anlatın."></textarea></label>
          <label>Bütçe aralığınız<select name="budget" required><option value="">Seçiniz</option><option>Henüz belirlemedim</option><option>10.000 – 30.000 TL</option><option>30.000 – 75.000 TL</option><option>75.000 – 150.000 TL</option><option>150.000 TL ve üzeri</option><option>Proje kapsamına göre değerlendirelim</option></select></label>
          <label>Hedef teslim zamanı<select name="timeline"><option>Esnek / Görüşebiliriz</option><option>1 ay içinde</option><option>1–3 ay</option><option>3–6 ay</option><option>6 ay ve üzeri</option></select></label>
          <label class="field-wide">Bizden tam olarak ne talep ediyorsunuz?<textarea name="needs" rows="3" placeholder="Tasarım, geliştirme, danışmanlık, bakım veya başka ihtiyaçlarınız..."></textarea></label>
          <label class="field-wide">Neden bu projeyi Kodtrend ile gerçekleştirmek istiyorsunuz?<textarea name="reason" rows="2" placeholder="Beklentiniz, önceliğiniz veya bizimle paylaşmak istediğiniz not..."></textarea></label>
        </div>
        <p class="project-privacy">Bu form şu anda başvuru özetinizi oluşturur. Siteye henüz e-posta / CRM gönderim altyapısı bağlanmadığı için talebiniz otomatik olarak iletilmez.</p>
        <div class="project-form-actions"><button class="button button-primary" type="submit">Başvuru özetini hazırla <span>↗</span></button><span id="project-form-status" role="status" aria-live="polite"></span></div>
      </form>
    </dialog>`;
  if (!document.getElementById('project-dialog')) document.body.insertAdjacentHTML('beforeend', modalMarkup);
  const dialog = document.getElementById('project-dialog');
  const close = dialog.querySelector('.project-close');
  const form = document.getElementById('project-form');
  const status = document.getElementById('project-form-status');
  const openDialog = (event) => {
    event.preventDefault();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  document.querySelectorAll(triggerSelector).forEach((link) => {
    if ((link.textContent || '').toLocaleLowerCase('tr-TR').includes('projenizi konuşalım')) {
      link.addEventListener('click', openDialog);
    }
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const labels = {name:'Ad / Firma',email:'E-posta',project:'Proje',type:'Proje türü',description:'Proje özeti',budget:'Bütçe',timeline:'Zaman planı',needs:'Talep edilen destek',reason:'Kodtrend tercihi'};
    const summary = ['KODTREND — PROJE BAŞVURUSU','',...Object.entries(labels).map(([key,label]) => label + ': ' + (data.get(key) || 'Belirtilmedi'))].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      status.textContent = 'Başvuru özetiniz kopyalandı. Gönderim kanalı bağlandığında bu form doğrudan iletilecek.';
    } catch (_) {
      const helper = document.createElement('textarea'); helper.value = summary; helper.style.position='fixed'; helper.style.opacity='0'; document.body.appendChild(helper); helper.select();
      const copied = document.execCommand('copy'); helper.remove();
      status.textContent = copied ? 'Başvuru özetiniz kopyalandı. Gönderim kanalı henüz bağlı değil.' : 'Özet hazırlanamadı; lütfen bilgilerinizi kontrol edin.';
    }
  });
})();
