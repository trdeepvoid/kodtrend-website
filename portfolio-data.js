window.KodtrendPortfolio = [
  {
    id: "ella-noa",
    title: "ELLA — NOA",
    category: "Marka & Web",
    filter: "marka",
    service: "Protez tırnak · Güzellik",
    description: "Güzellik markası için zarif, modern ve premium dijital marka deneyimi.",
    image: "assets/portfolio-ella-noa.svg",
    date: "2026-12-19",
    featured: true,
    presentation: true,
    concept: false
  },
  {
    id: "ngs-mekanik",
    title: "NGS MEKANİK",
    category: "Kurumsal Web",
    filter: "web",
    service: "Yangın söndürme ekipmanları",
    description: "Teknik güveni ve ürün uzmanlığını öne çıkaran kurumsal dijital vitrin.",
    image: "assets/portfolio-ngs-mekanik.svg",
    date: "2026-12-19",
    featured: true,
    presentation: true,
    concept: false
  },
  {
    id: "boss-universal-music",
    title: "BOSS UNIVERSAL MUSIC",
    category: "Müzik & Kreatif",
    filter: "kreatif",
    service: "Müzik · Sanatçı · Marka",
    description: "Müzik markası için güçlü görsel dil ve dijital iletişim konsepti.",
    image: "assets/portfolio-boss-universal.svg",
    date: "2026-12-19",
    featured: true,
    presentation: true,
    concept: false
  },
  {
    id: "mira-pr-studio",
    title: "MIRA PR STUDIO",
    category: "PR & İletişim",
    filter: "kreatif",
    service: "Halkla ilişkiler · Marka iletişimi",
    description: "Portfolyo sunumunu zenginleştirmek için hazırlanmış örnek PR marka çalışması.",
    image: "assets/portfolio-mira-pr.svg",
    date: "2026-12-19",
    featured: false,
    concept: true
  }
];

window.KodtrendPortfolioCard = function(item) {
  const concept = item.concept ? '<span class="portfolio-concept">KONSEPT ÇALIŞMA</span>' : (item.presentation ? '<span class="portfolio-concept">SUNUM GÖRSELİ</span>' : '');
  return '<article class="portfolio-card' + (item.concept ? ' is-concept' : '') + '">' +
    '<a class="portfolio-image-link" href="referanslarimiz.html" aria-label="' + item.title + ' çalışmasını referans galerimizde görüntüle">' +
      '<img class="portfolio-image" src="' + item.image + '" alt="' + item.title + ' — ' + item.service + '" loading="lazy">' +
      '<span class="portfolio-image-arrow" aria-hidden="true">↗</span>' +
    '</a>' +
    '<div class="portfolio-card-copy"><div class="portfolio-card-meta"><span>' + item.category + '</span>' + concept + '</div>' +
      '<h3>' + item.title + '</h3><p>' + item.description + '</p><span class="portfolio-service">' + item.service + '</span></div>' +
  '</article>';
};
