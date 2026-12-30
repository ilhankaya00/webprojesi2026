// ===================================================================
// KODLINGO - WEB UYGULAMASI JAVASCRIPT KODLARI
// ===================================================================

// Global degiskenler (Gercek Kullanici Durumu - localStorage ile kaydedilir)
var KAYIT_ANAHTARI = "kodlingo_gercek_veri_v1";
var HESAPLAR_ANAHTARI = "kodlingo_hesaplar_v1";
var AKTIF_OTURUM_ANAHTARI = "kodlingo_aktif_kullanici_v1";
var aktif_kullanici_anahtari = "misafir";
var giris_modali_sekme = "giris";

var kullanici_ad = "Misafir Öğrenci";
var secili_dil = "python";
var kullanici_can = 5;
var kullanici_elmas = 50;
var gun_serisi = 1;
var toplam_tp = 0;
var gunluk_ders_sayisi = 0;
var gunluk_hedef = 2;

// Dile ozel ilerleme takibi
var dil_ilerlemeleri = {
  python: { acik: 1, tamamlanan: [] },
  java: { acik: 1, tamamlanan: [] },
  rust: { acik: 1, tamamlanan: [] },
  c_cpp: { acik: 1, tamamlanan: [] },
  flutter: { acik: 1, tamamlanan: [] },
  html_css: { acik: 1, tamamlanan: [] }
};

// Oyun ici durum takibi
var suanki_ders_no = 1;
var acik_en_yuksek_ders = 1;
var tamamlanan_dersler = [];
var sandik_acildi_mi = false;
var iksir_aktif_mi = false;
var gunluk_tp_sayaci = 0;
var tp_gorev_odulu_alindi = false;
var rust_c_gorev_alindi = false;
var aktif_durum_filtresi = "tumu";

function hesaplariGetir() {
  try {
    var ham = localStorage.getItem(HESAPLAR_ANAHTARI);
    if (!ham) {
      var ornekHesap = {
        demo: varsayilanKullaniciVerisi("demo", "python", "1234")
      };
      localStorage.setItem(HESAPLAR_ANAHTARI, JSON.stringify(ornekHesap));
      return ornekHesap;
    }
    return JSON.parse(ham);
  } catch (e) {
    return {};
  }
}

function hesaplariKaydet(hesaplar) {
  try {
    localStorage.setItem(HESAPLAR_ANAHTARI, JSON.stringify(hesaplar));
  } catch (e) {
    console.log("Hesap kayit hatasi:", e);
  }
}

function varsayilanKullaniciVerisi(ad, baslangicDili, sifre) {
  return {
    ad: ad,
    sifre: sifre || "",
    secili_dil: baslangicDili || "python",
    kullanici_can: 5,
    kullanici_elmas: 50,
    gun_serisi: 1,
    toplam_tp: 0,
    gunluk_ders_sayisi: 0,
    gunluk_hedef: 2,
    sandik_acildi_mi: false,
    iksir_aktif_mi: false,
    gunluk_tp_sayaci: 0,
    tp_gorev_odulu_alindi: false,
    rust_c_gorev_alindi: false,
    dil_ilerlemeleri: {
      python: { acik: 1, tamamlanan: [] },
      java: { acik: 1, tamamlanan: [] },
      rust: { acik: 1, tamamlanan: [] },
      c_cpp: { acik: 1, tamamlanan: [] },
      flutter: { acik: 1, tamamlanan: [] },
      html_css: { acik: 1, tamamlanan: [] }
    }
  };
}

function paketiDegiskenlereYukle(paket) {
  kullanici_ad = paket.ad || paket.kullanici_ad || "Misafir Öğrenci";
  secili_dil = paket.secili_dil || "python";
  kullanici_can = typeof paket.kullanici_can === "number" ? paket.kullanici_can : 5;
  kullanici_elmas = typeof paket.kullanici_elmas === "number" ? paket.kullanici_elmas : 50;
  gun_serisi = typeof paket.gun_serisi === "number" ? paket.gun_serisi : 1;
  toplam_tp = typeof paket.toplam_tp === "number" ? paket.toplam_tp : 0;
  gunluk_ders_sayisi = typeof paket.gunluk_ders_sayisi === "number" ? paket.gunluk_ders_sayisi : 0;
  gunluk_hedef = typeof paket.gunluk_hedef === "number" ? paket.gunluk_hedef : 2;
  sandik_acildi_mi = !!paket.sandik_acildi_mi;
  iksir_aktif_mi = !!paket.iksir_aktif_mi;
  gunluk_tp_sayaci = typeof paket.gunluk_tp_sayaci === "number" ? paket.gunluk_tp_sayaci : 0;
  tp_gorev_odulu_alindi = !!paket.tp_gorev_odulu_alindi;
  rust_c_gorev_alindi = !!paket.rust_c_gorev_alindi;
  dil_ilerlemeleri = paket.dil_ilerlemeleri || varsayilanKullaniciVerisi(kullanici_ad).dil_ilerlemeleri;
}

function verileriKaydet() {
  try {
    dil_ilerlemeleri[secili_dil] = {
      acik: acik_en_yuksek_ders,
      tamamlanan: tamamlanan_dersler.slice()
    };

    if (aktif_kullanici_anahtari && aktif_kullanici_anahtari !== "misafir") {
      var hesaplar = hesaplariGetir();
      var mevcut = hesaplar[aktif_kullanici_anahtari] || {};
      mevcut.ad = kullanici_ad;
      mevcut.secili_dil = secili_dil;
      mevcut.kullanici_can = kullanici_can;
      mevcut.kullanici_elmas = kullanici_elmas;
      mevcut.gun_serisi = gun_serisi;
      mevcut.toplam_tp = toplam_tp;
      mevcut.gunluk_ders_sayisi = gunluk_ders_sayisi;
      mevcut.gunluk_hedef = gunluk_hedef;
      mevcut.sandik_acildi_mi = sandik_acildi_mi;
      mevcut.iksir_aktif_mi = iksir_aktif_mi;
      mevcut.gunluk_tp_sayaci = gunluk_tp_sayaci;
      mevcut.tp_gorev_odulu_alindi = tp_gorev_odulu_alindi;
      mevcut.rust_c_gorev_alindi = rust_c_gorev_alindi;
      mevcut.dil_ilerlemeleri = dil_ilerlemeleri;
      hesaplar[aktif_kullanici_anahtari] = mevcut;
      hesaplariKaydet(hesaplar);
    } else {
      var misafirPaket = varsayilanKullaniciVerisi(kullanici_ad, secili_dil);
      misafirPaket.kullanici_can = kullanici_can;
      misafirPaket.kullanici_elmas = kullanici_elmas;
      misafirPaket.gun_serisi = gun_serisi;
      misafirPaket.toplam_tp = toplam_tp;
      misafirPaket.gunluk_ders_sayisi = gunluk_ders_sayisi;
      misafirPaket.gunluk_hedef = gunluk_hedef;
      misafirPaket.sandik_acildi_mi = sandik_acildi_mi;
      misafirPaket.iksir_aktif_mi = iksir_aktif_mi;
      misafirPaket.gunluk_tp_sayaci = gunluk_tp_sayaci;
      misafirPaket.tp_gorev_odulu_alindi = tp_gorev_odulu_alindi;
      misafirPaket.rust_c_gorev_alindi = rust_c_gorev_alindi;
      misafirPaket.dil_ilerlemeleri = dil_ilerlemeleri;
      localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(misafirPaket));
    }
  } catch (e) {
    console.log("Kayit hatasi:", e);
  }
}

function verileriYukle() {
  try {
    var oturum = localStorage.getItem(AKTIF_OTURUM_ANAHTARI);
    if (oturum && oturum !== "misafir") {
      var hesaplar = hesaplariGetir();
      if (hesaplar[oturum]) {
        aktif_kullanici_anahtari = oturum;
        paketiDegiskenlereYukle(hesaplar[oturum]);
        return true;
      }
    }
    if (oturum === "misafir") {
      aktif_kullanici_anahtari = "misafir";
      var ham = localStorage.getItem(KAYIT_ANAHTARI);
      if (ham) {
        paketiDegiskenlereYukle(JSON.parse(ham));
      } else {
        paketiDegiskenlereYukle(varsayilanKullaniciVerisi("Misafir Öğrenci", "python"));
      }
      return true;
    }
    return false;
  } catch (e) {
    console.log("Yukleme hatasi:", e);
    return false;
  }
}

// Suanki quiz durumu icin degiskenler
var aktif_soru_listesi = [];
var suanki_soru_index = 0;
var secilen_secenek_index = null;
var kontrol_edildi_mi = false;
var ipucu_kullanildi_mi = false;
var konu_anlatimi_modu = false;
var konu_tekrar_bakiliyor = false;

// Modal onay fonksiyonu icin gecici degisken
var modal_onay_callback = null;

// ===================================================================
// DILLERIN SVG LOGOLARI
// ===================================================================
var dilSvgLogolari = {
  python: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" alt="Python" width="22" height="22" class="dil-logo-img">',
  java: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="Java" width="22" height="22" class="dil-logo-img">',
  rust: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg" alt="Rust" width="22" height="22" class="dil-logo-img">',
  c_cpp: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" alt="C / C++" width="22" height="22" class="dil-logo-img">',
  flutter: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" alt="Flutter" width="22" height="22" class="dil-logo-img">',
  html_css: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML & CSS" width="22" height="22" class="dil-logo-img">'
};

// ===================================================================
// YENI SES MOTORU (Gercek Ses Efektleri + Web Audio Yedek Motor)
// ===================================================================
var sesDosyalari = {
  dogru: "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3",
  yanlis: "https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3",
  tik: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3",
  odul: "https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3",
  kutlama: "https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3"
};

var onbellegiSesler = {};
for (var sesKey in sesDosyalari) {
  if (sesDosyalari.hasOwnProperty(sesKey)) {
    var audioObj = new Audio(sesDosyalari[sesKey]);
    audioObj.preload = "auto";
    audioObj.volume = sesKey === "tik" ? 0.25 : 0.45;
    onbellegiSesler[sesKey] = audioObj;
  }
}

var audioCtx = null;

function sesMotorunuHazirla() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Yumusak nota calmak icin yardimci
function notaCal(frekans, baslangic, sure, tip, maxGain) {
  var ctx = sesMotorunuHazirla();
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();

  osc.type = tip || "sine";
  osc.frequency.setValueAtTime(frekans, baslangic);

  gain.gain.setValueAtTime(0.001, baslangic);
  gain.gain.exponentialRampToValueAtTime(maxGain || 0.15, baslangic + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, baslangic + sure);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(baslangic);
  osc.stop(baslangic + sure);
}

function sesCal(tur) {
  try {
    var hazirSes = onbellegiSesler[tur];
    if (hazirSes) {
      var klon = hazirSes.cloneNode();
      klon.volume = hazirSes.volume;
      var playPromise = klon.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function() {
          yedekSentezSesCal(tur);
        });
      }
      return;
    }
  } catch (e) {}
  yedekSentezSesCal(tur);
}

function yedekSentezSesCal(tur) {
  try {
    var ctx = sesMotorunuHazirla();
    var now = ctx.currentTime;

    if (tur === "dogru") {
      // Duolingo tarzi tatli yukselen 3 nota akoru (E5 -> G#5 -> B5 -> E6)
      notaCal(659.25, now, 0.35, "sine", 0.16);         // E5
      notaCal(830.61, now + 0.08, 0.35, "sine", 0.18);    // G#5
      notaCal(987.77, now + 0.16, 0.40, "sine", 0.20);    // B5
      notaCal(1318.51, now + 0.24, 0.45, "triangle", 0.15); // E6
    } 
    else if (tur === "yanlis") {
      // Duolingo tarzi yumusak iki adimli dusus (kulak tirmalamayan ahsap/tok ses)
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      var filter = ctx.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(450, now);

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.25);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } 
    else if (tur === "tik") {
      // Baloncuk patlamasi gibi cok hafif klik sesi
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.04);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    }
    else if (tur === "odul") {
      // Hazine sandigi acilinca parilti sesi
      var notalar = [1046.50, 1318.51, 1567.98, 2093.00];
      for (var i = 0; i < notalar.length; i++) {
        notaCal(notalar[i], now + (i * 0.07), 0.3, "sine", 0.12);
      }
    }
    else if (tur === "kutlama") {
      // Ders bitince fanfar akoru
      notaCal(523.25, now, 0.4, "sine", 0.15);        // C5
      notaCal(659.25, now + 0.1, 0.4, "sine", 0.18);  // E5
      notaCal(783.99, now + 0.2, 0.4, "sine", 0.20);  // G5
      notaCal(1046.50, now + 0.3, 0.6, "triangle", 0.22); // C6
    }
  } catch (err) {
    console.log("Ses motoru hatasi (onemsiz):", err);
  }
}

// ===================================================================
// SITE-ICI MODAL SISTEMI
// ===================================================================
function siteModalAc(secenekler) {
  // secenekler: { baslik, mesaj, tip, butonMetni, iptalMetni, onayCallback }
  var overlay = document.getElementById("site-bilgi-modali");
  var baslikEl = document.getElementById("site-modal-baslik");
  var mesajEl = document.getElementById("site-modal-mesaj");
  var ikonEl = document.getElementById("site-modal-ikon");
  var butonlarEl = document.getElementById("site-modal-butonlar");

  baslikEl.innerText = secenekler.baslik || "Bildirim";
  mesajEl.innerText = secenekler.mesaj || "";
  modal_onay_callback = secenekler.onayCallback || null;

  // Ikon secimi (SVG vektor)
  var ikonSvg = "";
  var tip = secenekler.tip || "bilgi";

  if (tip === "basari") {
    ikonSvg = '<svg width="56" height="56" viewBox="0 0 24 24" fill="#58cc02"><circle cx="12" cy="12" r="10" fill="#d7ffb8"/><path d="M9 12l2 2 4-4" stroke="#58cc02" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  } else if (tip === "hata" || tip === "uyari") {
    ikonSvg = '<svg width="56" height="56" viewBox="0 0 24 24" fill="#ff4b4b"><circle cx="12" cy="12" r="10" fill="#ffdfe0"/><line x1="12" y1="8" x2="12" y2="12" stroke="#ea2b2b" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="16" r="1.2" fill="#ea2b2b"/></svg>';
  } else if (tip === "sandik" || tip === "odul") {
    ikonSvg = '<svg width="56" height="56" viewBox="0 0 24 24" fill="#1cb0f6"><circle cx="12" cy="12" r="10" fill="#ddf4ff"/><polygon points="6,6 18,6 21,11 12,20 3,11" stroke="#1899d6" stroke-width="1.8" fill="#1cb0f6"/></svg>';
  } else if (tip === "kilit") {
    ikonSvg = '<svg width="56" height="56" viewBox="0 0 24 24" fill="#ff9600"><circle cx="12" cy="12" r="10" fill="#ffe9c7"/><rect x="8" y="11" width="8" height="7" rx="1.5" fill="#ff9600"/><path d="M10 11V8.5a2 2 0 0 1 4 0V11" stroke="#ff9600" stroke-width="2" fill="none"/></svg>';
  } else {
    // Standart bilgi
    ikonSvg = '<svg width="56" height="56" viewBox="0 0 24 24" fill="#1cb0f6"><circle cx="12" cy="12" r="10" fill="#ddf4ff"/><circle cx="12" cy="8" r="1.2" fill="#1cb0f6"/><line x1="12" y1="11" x2="12" y2="16" stroke="#1cb0f6" stroke-width="2.5" stroke-linecap="round"/></svg>';
  }

  ikonEl.innerHTML = ikonSvg;

  // Butonlar olusturuluyor
  butonlarEl.innerHTML = "";

  if (secenekler.iptalMetni) {
    var iptalBtn = document.createElement("button");
    iptalBtn.className = "site-modal-btn ikincil";
    iptalBtn.innerText = secenekler.iptalMetni;
    iptalBtn.onclick = function() {
      siteModalKapat();
    };
    butonlarEl.appendChild(iptalBtn);
  }

  var anaBtn = document.createElement("button");
  anaBtn.className = "site-modal-btn ana";
  if (tip === "hata") anaBtn.className = "site-modal-btn kirmizi";
  if (tip === "sandik" || tip === "bilgi") anaBtn.className = "site-modal-btn mavi";
  
  anaBtn.innerText = secenekler.butonMetni || "TAMAM";
  anaBtn.onclick = function() {
    siteModalKapat();
    if (modal_onay_callback) {
      modal_onay_callback();
    }
  };
  butonlarEl.appendChild(anaBtn);

  // Modali goster
  overlay.classList.remove("gizli");
}

function siteModalKapat() {
  sesCal("tik");
  var overlay = document.getElementById("site-bilgi-modali");
  overlay.classList.add("gizli");
}

// ===================================================================
// DILLERE VE DERSLERE GORE KONU ANLATIMI (0'DAN BASLAYANLAR ICIN)
// ===================================================================
var konuAnlatimlari = {
  python: {
    1: {
      baslik: "Ders 1: Bilgisayara İlk Komut (print)",
      aciklama: "Kodlama, bilgisayara adım adım ne yapacağını söylemektir. Python'da ekrana bir yazı yazdırmak için print() komutunu kullanırız. Yazacağımız metni mutlaka tırnak (\" \") içine alırız.",
      kod: "print(\"Merhaba Dünya!\")\nprint(\"İlk kodumu yazdım\")",
      cikti: "Merhaba Dünya! | İlk kodumu yazdım",
      not: "Metinler her zaman tırnak içinde yazılır, sayılar ise tırnaksız yazılabilir."
    },
    2: {
      baslik: "Ders 2: Değişkenler (Bilgi Kutuları)",
      aciklama: "Değişkenleri, içinde bilgi sakladığımız etiketli kutular gibi düşünebilirsin. Örneğin 'puan = 10' dediğimizde, 'puan' kutusunun içine 10 sayısını koymuş oluruz. Doğru/Yanlış kararları içinse True ve False kullanılır.",
      kod: "isim = \"KodLingo\"\npuan = 10\naktif_mi = True\nprint(puan + 5)",
      cikti: "15",
      not: "True ve False değerlerinin ilk harfi Python'da her zaman büyük yazılır (bool veri tipi)."
    },
    3: {
      baslik: "Ders 3: Karar Yapıları (if / else)",
      aciklama: "Programlar duruma göre karar verebilir. 'Eğer (if) şart doğruysa bunu yap, değilse (else) şunu yap' mantığıyla çalışır. Python'da if satırının sonuna iki nokta (:) konur ve alt satır 4 boşluk içeriden yazılır.",
      kod: "yas = 20\nif yas >= 18:\n    print(\"Giriş serbest\")\nelse:\n    print(\"Yaşınız küçük\")",
      cikti: "Giriş serbest",
      not: "if satırının sonundaki ':' işaretini ve alt satırdaki girintiyi (boşluğu) unutma!"
    },
    4: {
      baslik: "Ders 4: Döngüler (Tekrarlayan İşlemler)",
      aciklama: "Aynı işi 5 kez alt alta yazmak yerine döngü kullanırız. 'for i in range(3):' yazdığımızda bilgisayar içerideki kodu 3 kez otomatik olarak tekrarlar.",
      kod: "for sayi in range(3):\n    print(\"KodLingo!\")",
      cikti: "KodLingo! (3 kez yazdırılır)",
      not: "range(3) ifadesi 0, 1 ve 2 sayılarını üretir; yani toplam 3 tur döner."
    },
    5: {
      baslik: "Ders 5: Bölüm Finali (Hepsini Birleştir)",
      aciklama: "Artık ekrana yazdırmayı, değişken oluşturmayı, if ile karar vermeyi ve for ile döngü kurmayı biliyorsun! Final testinde bu öğrendiklerini bir arada kullanacağız.",
      kod: "puan = 100\nif puan >= 50:\n    print(\"Tebrikler, geçtin!\")",
      cikti: "Tebrikler, geçtin!",
      not: "Sıra sende! Öğrendiğin kalıpları kullanarak final sorularını çöz."
    }
  },
  java: {
    1: {
      baslik: "Java Temelleri: main Metodu ve System.out.println",
      aciklama: "Java nesne yönelimli bir dildir ve her program bir sınıf (class) içinde başlar. Kodun çalışmaya başladığı ana giriş kapısı public static void main metodudur. Konsola satır yazdırmak için System.out.println() kullanılır.",
      kod: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"KodLingo\");\n    }\n}",
      cikti: "KodLingo",
      not: "Java'da her komut satırının sonuna noktalı virgül (;) koymayı unutmamalısın."
    }
  },
  rust: {
    1: {
      baslik: "Rust Temelleri: let Değişkenleri ve println! Makrosu",
      aciklama: "Rust bellek güvenliği odaklı bir dildir. 'let' ile tanımlanan değişkenler varsayılan olarak değiştirilemez (immutable) olur; değerini değiştirmek istersen 'let mut' yazmalısın. Ekrana yazı yazmak için sonu ünlem (!) ile biten println! makrosu kullanılır.",
      kod: "fn main() {\n    let mut puan = 10;\n    puan = 20;\n    println!(\"Puan: {}\", puan);\n}",
      cikti: "Puan: 20",
      not: "Rust'ta sonu '!' ile biten ifadeler normal fonksiyon değil, makro (macro) olarak adlandırılır."
    }
  },
  c_cpp: {
    1: {
      baslik: "C / C++ Temelleri: stdio.h ve Pointer (İşaretçi)",
      aciklama: "C dilinde ekrana printf ile yazı yazdırabilmek için dosyanın en üstüne <stdio.h> kütüphanesini eklememiz gerekir. Ayrıca başka bir değişkenin bellekteki adresini tutan özel değişkenlere Pointer (İşaretçi) denir.",
      kod: "#include <stdio.h>\n\nint main() {\n    int sayi = 42;\n    int *ptr = &sayi;\n    printf(\"Sayi: %d\", *ptr);\n    return 0;\n}",
      cikti: "Sayi: 42",
      not: "'&' işareti değişkenin bellek adresini alır, '*' işareti ise o adresteki değeri gösterir."
    }
  },
  flutter: {
    1: {
      baslik: "Flutter (Dart) Temelleri: Widget Mantığı ve build()",
      aciklama: "Flutter'da ekranda gördüğün buton, yazı, boşluk ve hatta sayfanın kendisi birer Widget'tır ('Everything is a widget'). Sabit görünümlü bir StatelessWidget oluştururken arayüzü çizmek için build() metodunu override etmek zorunludur.",
      kod: "class MerhabaWidget extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return Text(\"Selam Flutter!\");\n  }\n}",
      cikti: "Ekranda 'Selam Flutter!' yazısı görünür",
      not: "build(BuildContext context) metodu her zaman ekrana çizilecek bir Widget döndürmelidir."
    }
  },
  html_css: {
    1: {
      baslik: "HTML & CSS Temelleri: Başlık Etiketleri ve Flexbox",
      aciklama: "HTML web sayfasının iskeletini oluşturur; en büyük ve en önemli ana başlık için <h1> etiketi kullanılır. CSS ise tasarımı yapar ve elemanları yan yana esnek biçimde hizalamak için 'display: flex;' özelliği kullanılır.",
      kod: "<h1>KodLingo'ya Hoş Geldin</h1>\n\n/* CSS tarafı */\n.kutu {\n    display: flex;\n    justify-content: center;\n}",
      cikti: "Ortalanmış büyük bir ana başlık görünür",
      not: "Başlık etiketleri <h1>'den <h6>'ya doğru küçülür; sayfa ana başlığı için <h1> tercih edilir."
    }
  }
};

// ===================================================================
// DILLERE GORE GERCEK DERS VE MINI OYUN VERILERI
// ===================================================================
var dilVerileri = {
  python: {
    isim: "Python",
    bolumBaslik: "Temel Sözdizimi & İlk Kodlar",
    bolumAciklama: "Sıfırdan başlayarak ekrana yazdırma, değişkenler, koşullar ve döngüler",
    dersler: {
      1: [
        {
          tip: "coktan_secmeli",
          kategori: "Python Giriş",
          soru: "Python'da ekrana yazı bastırmak için hangi fonksiyon kullanılır?",
          kod: "# Ekrana 'Selam Dünya' yazdırmak istiyoruz:\n???(\"Selam Dünya\")",
          secenekler: ["print()", "echo()", "console.log()", "System.out.println()"],
          dogru: 0,
          aciklama: "Python'da konsola yazı print() fonksiyonu ile yazdırılır."
        },
        {
          tip: "bosluk",
          kategori: "Kalıp Tamamlama",
          soru: "Boşluğu doğru kodla doldurarak ekrana 'Merhaba' yazdır:",
          kod: "___(\"Merhaba\")",
          secenekler: ["print", "yaz", "show", "input"],
          dogru: 0,
          aciklama: "print komutu parantez içindeki metni ekrana basar."
        },
        {
          tip: "sirala",
          kategori: "Kod Dizme Mini Oyunu",
          soru: "Ekrana 'KodLingo' yazdıran Python kodunu doğru sıraya diz:",
          parcalar: ["print(", "\"KodLingo\"", ")"],
          aciklama: "Önce fonksiyon adı ve açılış parantezi 'print(', sonra tırnaklı metin, en son ')' gelir."
        }
      ],
      2: [
        {
          tip: "coktan_secmeli",
          kategori: "Python Değişkenleri",
          soru: "Aşağıdaki kod çalıştırıldığında ekranda ne yazar?",
          kod: "sayi1 = 10\nsayi2 = 5\nsonuc = sayi1 + sayi2\nprint(sonuc)",
          secenekler: ["105", "15", "sayi1 + sayi2", "Hata verir"],
          dogru: 1,
          aciklama: "10 ile 5 sayısal olarak toplanınca sonuç 15 olur."
        },
        {
          tip: "bosluk",
          kategori: "Kalıp Tamamlama",
          soru: "Değişkenin değerini 'True' (Doğru) yapmak için boşluğa ne gelmelidir?",
          kod: "aktif_mi = ___\nprint(type(aktif_mi))",
          secenekler: ["True", "true", "evet", "1.5"],
          dogru: 0,
          aciklama: "Python'da mantıksal Boolean değerleri büyük harfle True veya False yazılır."
        },
        {
          tip: "sirala",
          kategori: "Kod Dizme Mini Oyunu",
          soru: "'puan' adında bir değişken oluşturup değerini 50 yap:",
          parcalar: ["puan", " = ", "50"],
          aciklama: "Değişken oluştururken önce isim, sonra '=' işareti, sonra değer yazılır."
        }
      ],
      3: [
        {
          tip: "bosluk",
          kategori: "Kalıp Tamamlama",
          soru: "Yaş 18 veya büyükse ekrana yazdırmak için şart kalıbını tamamla:",
          kod: "yas = 20\n___ yas >= 18:\n    print(\"Giriş serbest\")",
          secenekler: ["if", "for", "else", "def"],
          dogru: 0,
          aciklama: "Koşul belirtmek için 'if' (eğer) anahtar kelimesi kullanılır."
        },
        {
          tip: "coktan_secmeli",
          kategori: "Karar Yapıları",
          soru: "Bu kod çalıştırıldığında ekranda ne görünür?",
          kod: "puan = 40\nif puan >= 50:\n    print(\"Geçti\")\nelse:\n    print(\"Kaldı\")",
          secenekler: ["Geçti", "Kaldı", "40", "Hiçbir şey"],
          dogru: 1,
          aciklama: "40 sayısı 50'den büyük olmadığı için 'else' bloğu çalışır ve 'Kaldı' yazar."
        },
        {
          tip: "sirala",
          kategori: "Kod Dizme Mini Oyunu",
          soru: "'x == 5' şartını kontrol eden if satırını sıraya diz:",
          parcalar: ["if ", "x == 5", ":"],
          aciklama: "Python'da if satırı mutlaka iki nokta üst üste (:) ile biter."
        }
      ],
      4: [
        {
          tip: "bosluk",
          kategori: "Kalıp Tamamlama",
          soru: "Kodun 3 kez tekrarlanması için döngü kalıbını tamamla:",
          kod: "___ i in range(3):\n    print(\"Merhaba\")",
          secenekler: ["for", "if", "print", "let"],
          dogru: 0,
          aciklama: "Belirli sayıda tekrar için 'for' döngüsü kullanılır."
        },
        {
          tip: "coktan_secmeli",
          kategori: "Döngüler",
          soru: "Aşağıdaki döngü ekrana kaç tane yıldız (*) yazar?",
          kod: "for i in range(4):\n    print(\"*\")",
          secenekler: ["1", "3", "4", "5"],
          dogru: 2,
          aciklama: "range(4) döngüyü 4 kez çalıştırır, dolayısıyla 4 yıldız yazdırılır."
        },
        {
          tip: "sirala",
          kategori: "Kod Dizme Mini Oyunu",
          soru: "5 kez dönen bir for döngüsü başlığını sıraya diz:",
          parcalar: ["for ", "i in ", "range(5)", ":"],
          aciklama: "Doğru kalıp: 'for i in range(5):' şeklindedir."
        }
      ],
      5: [
        {
          tip: "sirala",
          kategori: "Final: Kod Dizme",
          soru: "Ekrana 100 sayısını yazdıran komutu oluştur:",
          parcalar: ["print(", "100", ")"],
          aciklama: "Sayılar print() içine tırnaksız yazılabilir."
        },
        {
          tip: "bosluk",
          kategori: "Final: Kalıp Tamamlama",
          soru: "Şart doğru değilse çalışacak bloğu tamamla:",
          kod: "if sicaklik > 30:\n    print(\"Sıcak\")\n___:\n    print(\"Normal\")",
          secenekler: ["else", "for", "print", "true"],
          dogru: 0,
          aciklama: "if koşulu sağlanmadığında 'else:' bloğu çalışır."
        },
        {
          tip: "coktan_secmeli",
          kategori: "Final Değerlendirme",
          soru: "Bu programın çıktısı ne olur?",
          kod: "toplam = 0\nfor i in range(3):\n    toplam = toplam + 2\nprint(toplam)",
          secenekler: ["2", "4", "6", "0"],
          dogru: 2,
          aciklama: "Döngü 3 tur döner ve her turda toplama 2 ekler: 2 + 2 + 2 = 6."
        }
      ]
    },
    sorular: [
      {
        tip: "coktan_secmeli",
        kategori: "Python Temelleri",
        soru: "Python'da ekrana yazı bastırmak için hangi fonksiyon kullanılır?",
        kod: "# Ekrana 'Selam Dünya' yazdırmak istiyoruz:\n???(\"Selam Dünya\")",
        secenekler: ["print()", "echo()", "console.log()", "System.out.println()"],
        dogru: 0,
        aciklama: "Python'da konsola yazı print() fonksiyonu ile yazdırılır."
      }
    ]
  },

  java: {
    isim: "Java",
    bolumBaslik: "OOP & Java Temelleri",
    bolumAciklama: "Main metodu, class yapıları ve tip tanımları",
    sorular: [
      {
        tip: "bosluk",
        kategori: "Java Giriş",
        soru: "Bir Java programının başlangıç noktası olan metodu tamamla:",
        kod: "public class Main {\n    public static void ___(String[] args) {\n        // Kod burda başlar\n    }\n}",
        secenekler: ["main", "start", "run", "init"],
        dogru: 0,
        aciklama: "Java uygulamaları 'public static void main' metoduyla çalışmaya başlar."
      },
      {
        tip: "coktan_secmeli",
        kategori: "Java Konsol",
        soru: "Java'da konsola satır yazdırmak için ne yazılır?",
        kod: "public static void main(String[] args) {\n    ???.println(\"KodLingo\");\n}",
        secenekler: ["System.out", "Console.write", "print", "echo"],
        dogru: 0,
        aciklama: "Java'da konsola çıktı System.out.println() ile verilir."
      },
      {
        tip: "sirala",
        kategori: "Kod Dizme Mini Oyunu",
        soru: "Java'da 'int sayi = 10;' satırını sıraya diz:",
        parcalar: ["int ", "sayi", " = 10", ";"],
        aciklama: "Java'da değişken tipi (int) başa, noktalı virgül (;) sona gelir."
      }
    ]
  },

  rust: {
    isim: "Rust",
    bolumBaslik: "Güvenli Bellek & Rust Temelleri",
    bolumAciklama: "fn main, mut anahtar kelimesi ve sahiplik (ownership)",
    sorular: [
      {
        tip: "coktan_secmeli",
        kategori: "Rust Değişkenleri",
        soru: "Rust'ta değişkenler varsayılan olarak nasıldır?",
        kod: "fn main() {\n    let x = 5;\n    x = 6; // Hata verir mi?\n}",
        secenekler: ["Değiştirilemez (Immutable)", "Her zaman değiştirilebilir", "Sadece string olabilir", "Globaldir"],
        dogru: 0,
        aciklama: "Rust'ta 'let' ile tanımlanan değişkenler varsayılan olarak immutable (değiştirilemez) olur."
      },
      {
        tip: "bosluk",
        kategori: "Rust Makroları",
        soru: "Rust'ta konsola yazdırmak için boşluğa hangi makro gelmelidir?",
        kod: "fn main() {\n    ___(\"Merhaba Rustaceans!\");\n}",
        secenekler: ["println!", "print_line", "echo!", "write"],
        dogru: 0,
        aciklama: "Rust'ta ekrana yazdırmak için println! makrosu kullanılır."
      },
      {
        tip: "sirala",
        kategori: "Kod Dizme Mini Oyunu",
        soru: "Değiştirilebilir (mutable) bir değişken tanımla:",
        parcalar: ["let ", "mut ", "x = 5", ";"],
        aciklama: "Değiştirilebilir değişkenler için 'let mut' kalıbı kullanılır."
      }
    ]
  },

  c_cpp: {
    isim: "C / C++",
    bolumBaslik: "Sistem Programlama & Pointer",
    bolumAciklama: "#include kütüphaneleri, printf ve işaretçi mantığı",
    sorular: [
      {
        tip: "bosluk",
        kategori: "C Dili Temelleri",
        soru: "C dilinde standart giriş/çıkış için hangi başlık dosyası dahil edilir?",
        kod: "#include <___.h>\n\nint main() {\n    printf(\"Selam C\");\n    return 0;\n}",
        secenekler: ["stdio", "iostream", "math", "windows"],
        dogru: 0,
        aciklama: "printf ve scanf için <stdio.h> (Standard Input Output) gereklidir."
      },
      {
        tip: "coktan_secmeli",
        kategori: "C Dili İşaretçiler",
        soru: "Bir değişkenin bellek adresini tutan özel değişken tipine ne ad verilir?",
        kod: "int sayi = 42;\nint *ptr = &sayi; // ptr nedir?",
        secenekler: ["Pointer (İşaretçi)", "Array", "Float", "Macro"],
        dogru: 0,
        aciklama: "* ile tanımlanan ve & ile adres alan değişkenler pointer'dır."
      },
      {
        tip: "sirala",
        kategori: "Kod Dizme Mini Oyunu",
        soru: "C'de ekrana yazı basan printf satırını sıraya diz:",
        parcalar: ["printf(", "\"Selam\"", ");"],
        aciklama: "C dilinde her ifade noktalı virgül (;) ile biter."
      }
    ]
  },

  flutter: {
    isim: "Flutter (Dart)",
    bolumBaslik: "Widget Dünyası & Arayüz",
    bolumAciklama: "Stateless/Stateful widgetlar ve mobil sayfa yapısı",
    sorular: [
      {
        tip: "coktan_secmeli",
        kategori: "Flutter Felsefesi",
        soru: "Flutter'da arayüzdeki hemen hemen her şey bir nedir?",
        kod: "// Buton, metin, padding hatta sayfanın kendisi bile...\nclass MyWidget extends StatelessWidget { ... }",
        secenekler: ["Widget", "HTML etiketi", "Activity", "Component"],
        dogru: 0,
        aciklama: "Flutter'ın mottosu 'Everything is a widget' yani her şey bir widget'tır."
      },
      {
        tip: "bosluk",
        kategori: "Flutter Metotları",
        soru: "StatelessWidget oluştururken override edilmesi gereken metodu tamamla:",
        kod: "class KodLingoApp extends StatelessWidget {\n  @override\n  Widget ___(BuildContext context) {\n    return Container();\n  }\n}",
        secenekler: ["build", "render", "create", "start"],
        dogru: 0,
        aciklama: "Tüm widgetlar çizilmek için 'Widget build(BuildContext context)' metoduna ihtiyaç duyar."
      },
      {
        tip: "sirala",
        kategori: "Kod Dizme Mini Oyunu",
        soru: "Ekrana yazı yazan bir Text widget'ı oluştur:",
        parcalar: ["Text(", "\"Merhaba\"", ")"],
        aciklama: "Flutter'da metin göstermek için Text(\"...\") widget'ı kullanılır."
      }
    ]
  },

  html_css: {
    isim: "HTML & CSS",
    bolumBaslik: "Web Tasarım & İskelet",
    bolumAciklama: "Etiketler, flexbox ve sayfa yerleşimleri",
    sorular: [
      {
        tip: "coktan_secmeli",
        kategori: "HTML Temelleri",
        soru: "Bir sayfadaki en önemli ve en büyük başlık için hangi HTML etiketi kullanılır?",
        kod: "<???>Sitemize Hoş Geldiniz</???>",
        secenekler: ["<h1>", "<header>", "<h6>", "<title>"],
        dogru: 0,
        aciklama: "En büyük ve ana başlık etiketi <h1>'dir."
      },
      {
        tip: "bosluk",
        kategori: "CSS Hizalama",
        soru: "CSS'te elemanları esnek kutu (flexbox) olarak dizmek için kalıbı tamamla:",
        kod: ".kutu-alani {\n    display: ___;\n    justify-content: center;\n}",
        secenekler: ["flex", "inline", "fixed", "hidden"],
        dogru: 0,
        aciklama: "Modern web tasarımında esnek kutu modeli için 'display: flex;' kullanılır."
      },
      {
        tip: "sirala",
        kategori: "Kod Dizme Mini Oyunu",
        soru: "HTML'de geçerli bir ana başlık etiketini sıraya diz:",
        parcalar: ["<h1>", "KodLingo", "</h1>"],
        aciklama: "HTML etiketleri açılır (<tag>) ve eğik çizgi ile kapanır (</tag>)."
      }
    ]
  }
};

// ===================================================================
// SAYFA DEGISIKLIGI / MENU GECISLERI (Sekmeler arasi gecis)
// ===================================================================
function sayfaDegistir(sayfaAdi, sessiz) {
  if (!sessiz) {
    sesCal("tik");
  }
  console.log("Menu tiklandi, gidilen sayfa: " + sayfaAdi);

  var sayfalar = document.querySelectorAll(".sayfa-bolumu");
  for (var i = 0; i < sayfalar.length; i++) {
    sayfalar[i].classList.remove("aktif");
  }

  var butonlar = document.querySelectorAll(".menu-btn");
  for (var j = 0; j < butonlar.length; j++) {
    butonlar[j].classList.remove("aktif");
  }

  var hedefSayfa = document.getElementById("sayfa-" + sayfaAdi);
  var hedefButon = document.getElementById("btn-" + sayfaAdi);

  if (hedefSayfa) {
    hedefSayfa.classList.add("aktif");
  }
  if (hedefButon) {
    hedefButon.classList.add("aktif");
  } else if (sayfaAdi === "gorevler" || sayfaAdi === "magaza") {
    var profilBtn = document.getElementById("btn-profil");
    if (profilBtn) profilBtn.classList.add("aktif");
  }

  if (sayfaAdi === "profil") {
    profilGuncelle();
  }
  if (sayfaAdi === "liderlik") {
    liderlikTablosunuCiz();
  }
}

// ===================================================================
// DIL SECME VE DROPDOWN KONTROLU
// ===================================================================
function dilMenusuAcKapat() {
  sesCal("tik");
  var menu = document.getElementById("dil-dropdown-menu");
  if (menu.classList.contains("gizli")) {
    menu.classList.remove("gizli");
  } else {
    menu.classList.add("gizli");
  }
}

document.addEventListener("click", function(event) {
  var buton = document.getElementById("dil-secim-butonu");
  var menu = document.getElementById("dil-dropdown-menu");
  if (buton && menu) {
    if (!buton.contains(event.target) && !menu.contains(event.target)) {
      menu.classList.add("gizli");
    }
  }
});

function dilSec(dilKodu, sessiz) {
  if (!sessiz) {
    sesCal("tik");
  }
  secili_dil = dilKodu;

  var secilenBilgi = dilVerileri[dilKodu];
  if (!secilenBilgi) return;

  // Secilen dilin kayitli ilerlemesini yukle
  var dilKaydi = dil_ilerlemeleri[dilKodu] || { acik: 1, tamamlanan: [] };
  acik_en_yuksek_ders = dilKaydi.acik || 1;
  tamamlanan_dersler = (dilKaydi.tamamlanan || []).slice();

  // Ust bardaki dil logosu (SVG) ve adi guncellenir
  var svgKodu = dilSvgLogolari[dilKodu] || "";
  document.getElementById("aktif-dil-ikonu").innerHTML = svgKodu;
  document.getElementById("aktif-dil-adi").innerText = secilenBilgi.isim;

  // Kurs banner'ini guncelle
  document.getElementById("banner-bolum-baslik").innerText = secilenBilgi.bolumBaslik;
  document.getElementById("banner-bolum-aciklama").innerText = secilenBilgi.bolumAciklama;

  // Dropdown'u kapat
  document.getElementById("dil-dropdown-menu").classList.add("gizli");

  yolHaritasiniGuncelle();
  liderlikTablosunuCiz();
  dersAraVeFiltrele();

  if (!sessiz) {
    verileriKaydet();
  }

  // Ogren sayfasina gecirelim
  sayfaDegistir("ogren", true);
}

// ===================================================================
// QUIZ / DERS SISTEMI
// ===================================================================
function adminSorulariniBirlestir(dilKodu, dersNo, temelListe) {
  try {
    var ham = localStorage.getItem("kodlingo_sorular_v1");
    if (!ham) return temelListe;

    var kayitliSorular = JSON.parse(ham);
    var dilSorulari = [];
    for (var i = 0; i < kayitliSorular.length; i++) {
      if (kayitliSorular[i].dil === dilKodu) {
        dilSorulari.push(kayitliSorular[i]);
      }
    }

    // Varsayilan coktan_secmeli sorularin ID eslesmesi (Admin'den guncellenen/silinenleri yakalamak icin)
    var varsayilanIdHaritasi = {
      "python:1": 101,
      "python:2": 102,
      "java:1": 103,
      "rust:1": 104,
      "c_cpp:1": 105,
      "flutter:1": 106,
      "html_css:1": 107
    };

    var haritaId = varsayilanIdHaritasi[dilKodu + ":" + dersNo] || varsayilanIdHaritasi[dilKodu + ":1"];
    var sonuc = [];

    for (var j = 0; j < temelListe.length; j++) {
      var soru = temelListe[j];
      if (soru.tip === "coktan_secmeli" && haritaId && j === 0) {
        // Admin panelinde bu kayit duruyor mu veya guncellendi mi kontrol et
        var bulunan = null;
        for (var k = 0; k < dilSorulari.length; k++) {
          if (dilSorulari[k].id === haritaId) {
            bulunan = dilSorulari[k];
            break;
          }
        }
        if (bulunan) {
          sonuc.push(bulunan);
        }
      } else {
        sonuc.push(soru);
      }
    }

    // Admin panelinden yeni eklenen sorulari (id >= 108) derse ekle
    if (dersNo === 1 || dilKodu !== "python") {
      for (var m = 0; m < dilSorulari.length; m++) {
        if (dilSorulari[m].id >= 108) {
          sonuc.push(dilSorulari[m]);
        }
      }
    }

    return sonuc.length > 0 ? sonuc : temelListe;
  } catch (e) {
    return temelListe;
  }
}

function dersBaslat(dersNo) {
  sesCal("tik");
  suanki_ders_no = dersNo;

  if (kullanici_can <= 0) {
    siteModalAc({
      baslik: "Canların Tükendi!",
      mesaj: "Hiç canın kalmadı. Mağazadan topladığın elmaslarla canlarını hemen 5'e tamamlayabilirsin.",
      tip: "uyari",
      butonMetni: "MAĞAZAYA GİT",
      onayCallback: function() {
        sayfaDegistir("magaza");
      }
    });
    return;
  }

  var dil = dilVerileri[secili_dil];
  var temelListe = (dil.dersler && dil.dersler[dersNo]) ? dil.dersler[dersNo] : dil.sorular;
  aktif_soru_listesi = adminSorulariniBirlestir(secili_dil, dersNo, temelListe);
  suanki_soru_index = 0;
  secilen_secenek_index = null;
  kontrol_edildi_mi = false;
  konu_tekrar_bakiliyor = false;

  var modal = document.getElementById("quiz-modali");
  modal.classList.remove("gizli");
  document.documentElement.classList.add("modal-acik");
  document.body.classList.add("modal-acik");

  konuAnlatiminiGoster();
}

function konuAnlatiminiGoster() {
  konu_anlatimi_modu = true;
  var dil = dilVerileri[secili_dil];
  var dilKonulari = konuAnlatimlari[secili_dil];
  var konu = (dilKonulari && dilKonulari[suanki_ders_no]) ? dilKonulari[suanki_ders_no] : dilKonulari[1];

  document.getElementById("konu-anlatim-alani").classList.remove("gizli");
  document.getElementById("soru-kart-alani").classList.add("gizli");
  document.getElementById("btn-konuya-don").classList.add("gizli");
  var aiSorBtn = document.getElementById("btn-ai-sor");
  if (aiSorBtn) aiSorBtn.classList.add("gizli");

  document.getElementById("konu-dil-rozet").innerText = dil.isim + " • Konu Anlatımı";
  document.getElementById("konu-basligi").innerText = konu.baslik;
  document.getElementById("konu-aciklamasi").innerText = konu.aciklama;
  document.getElementById("konu-ornek-kod").innerText = konu.kod;
  document.getElementById("konu-ornek-cikti").innerText = konu.cikti;
  document.getElementById("konu-onemli-not").innerText = konu.not;
  document.getElementById("ornek-kopyala-btn").innerText = "Kopyala";

  document.getElementById("quiz-can-sayi").innerText = kullanici_can;
  if (!konu_tekrar_bakiliyor) {
    document.getElementById("quiz-ilerleme-cubugu").style.width = "0%";
  }

  document.getElementById("quiz-alt-paneli").className = "quiz-alt-bar normal-durum";
  document.getElementById("quiz-bildirim-alani").classList.add("gizli");
  document.getElementById("btn-atla").classList.add("gizli");
  document.getElementById("btn-ipucu").classList.add("gizli");

  var kontrolBtn = document.getElementById("btn-kontrol");
  kontrolBtn.className = "kontrol-btn";
  kontrolBtn.innerText = konu_tekrar_bakiliyor ? "TESTE DÖN" : "ANLADIM, TESTE BAŞLA";
}

function konuAnlatiminiTekrarAc() {
  sesCal("tik");
  konu_tekrar_bakiliyor = true;
  konuAnlatiminiGoster();
}

function ornekKoduKopyala() {
  var kodEl = document.getElementById("konu-ornek-kod");
  var btn = document.getElementById("ornek-kopyala-btn");
  if (!kodEl || !btn) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(kodEl.innerText);
  }
  sesCal("tik");
  btn.innerText = "Kopyalandı!";
  setTimeout(function() {
    btn.innerText = "Kopyala";
  }, 1500);
}

function testiBaslat() {
  konu_anlatimi_modu = false;
  konu_tekrar_bakiliyor = false;
  document.getElementById("konu-anlatim-alani").classList.add("gizli");
  document.getElementById("soru-kart-alani").classList.remove("gizli");
  document.getElementById("btn-konuya-don").classList.remove("gizli");
  var aiSorBtn = document.getElementById("btn-ai-sor");
  if (aiSorBtn) aiSorBtn.classList.remove("gizli");
  var aiKutusu = document.getElementById("quiz-ai-kutusu");
  if (aiKutusu) aiKutusu.classList.add("gizli");
  soruyuEkranaBas();
}

function soruyuEkranaBas() {
  konu_anlatimi_modu = false;
  kontrol_edildi_mi = false;
  secilen_secenek_index = null;
  ipucu_kullanildi_mi = false;
  document.getElementById("konu-anlatim-alani").classList.add("gizli");
  document.getElementById("soru-kart-alani").classList.remove("gizli");
  document.getElementById("btn-konuya-don").classList.remove("gizli");
  var aiSorBtn = document.getElementById("btn-ai-sor");
  if (aiSorBtn) aiSorBtn.classList.remove("gizli");
  var aiKutusu = document.getElementById("quiz-ai-kutusu");
  if (aiKutusu) aiKutusu.classList.add("gizli");

  var soruObj = aktif_soru_listesi[suanki_soru_index];
  var toplamSoru = aktif_soru_listesi.length;

  var yuzde = ((suanki_soru_index) / toplamSoru) * 100;
  document.getElementById("quiz-ilerleme-cubugu").style.width = yuzde + "%";

  document.getElementById("quiz-can-sayi").innerText = kullanici_can;

  document.getElementById("soru-kategori-etiket").innerText = soruObj.kategori;
  document.getElementById("soru-basligi").innerText = soruObj.soru;

  var altBar = document.getElementById("quiz-alt-paneli");
  altBar.className = "quiz-alt-bar normal-durum";
  document.getElementById("quiz-bildirim-alani").classList.add("gizli");

  var kontrolBtn = document.getElementById("btn-kontrol");
  kontrolBtn.innerText = "KONTROL ET";
  kontrolBtn.className = "kontrol-btn pasif";

  document.getElementById("btn-atla").classList.remove("gizli");

  var kopyalaBtn = document.getElementById("kod-kopyala-btn");
  if (kopyalaBtn) {
    kopyalaBtn.innerText = "Kopyala";
    kopyalaBtn.classList.remove("kopyalandi");
  }

  var kodAlani = document.getElementById("soru-kod-alani");
  var secenekKutusu = document.getElementById("secenekler-kutusu");
  var dizmeAlani = document.getElementById("kod-dizme-alani");
  var talimatEl = document.getElementById("soru-alt-talimat");
  var ipucuBtn = document.getElementById("btn-ipucu");

  secenekKutusu.innerHTML = "";

  if (soruObj.tip === "sirala") {
    // 1. KOD DIZME MINI OYUNU (SURUKLE-BIRAK & TIKLA)
    kodAlani.classList.add("gizli");
    secenekKutusu.classList.add("gizli");
    dizmeAlani.classList.remove("gizli");
    if (ipucuBtn) ipucuBtn.classList.add("gizli");
    if (talimatEl) talimatEl.innerText = "Kod bloklarını sürükleyerek veya tıklayarak sıraya diz:";

    kodDizmeOyununuKur(soruObj.parcalar);
  } else {
    // 2. COKTAN SECMELI VEYA KALIP BOSLUK DOLDURMA
    kodAlani.classList.remove("gizli");
    secenekKutusu.classList.remove("gizli");
    dizmeAlani.classList.add("gizli");
    if (ipucuBtn) {
      ipucuBtn.classList.remove("gizli");
      ipucuBtn.classList.remove("kullanildi");
      ipucuBtn.disabled = false;
    }

    var kodIcerikEl = document.getElementById("soru-kod-icerik");
    if (soruObj.tip === "bosluk") {
      if (talimatEl) talimatEl.innerText = "Boşluğa gelecek doğru kodu seç:";
      var guvenliKod = soruObj.kod
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      kodIcerikEl.innerHTML = guvenliKod.replace("___", '<span class="kod-bosluk" id="aktif-kod-bosluk">___</span>');
    } else {
      if (talimatEl) talimatEl.innerText = "Doğru seçeneği tıkla:";
      kodIcerikEl.innerText = soruObj.kod;
    }

    for (var i = 0; i < soruObj.secenekler.length; i++) {
      var secenekMetin = soruObj.secenekler[i];
      var btn = document.createElement("button");
      btn.className = "secenek-butonu";
      btn.setAttribute("onclick", "secenekSec(" + i + ")");

      var noSpan = document.createElement("span");
      noSpan.className = "secenek-no";
      noSpan.innerText = i + 1;

      var metinSpan = document.createElement("span");
      metinSpan.innerText = secenekMetin;

      btn.appendChild(noSpan);
      btn.appendChild(metinSpan);
      secenekKutusu.appendChild(btn);
    }
  }
}

function kodDizmeOyununuKur(parcalar) {
  var hedef = document.getElementById("kod-dizme-hedef");
  var havuz = document.getElementById("kod-dizme-havuz");
  hedef.innerHTML = '<span class="dizme-ipucu" id="dizme-ipucu">Kod bloklarını sırayla buraya sürükle veya tıkla...</span>';
  havuz.innerHTML = "";

  // Parcalari karistir
  var karisik = parcalar.slice();
  for (var i = karisik.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var gecici = karisik[i];
    karisik[i] = karisik[r];
    karisik[r] = gecici;
  }
  if (karisik.length > 1 && karisik.join("") === parcalar.join("")) {
    var ilk = karisik.shift();
    karisik.push(ilk);
  }

  for (var j = 0; j < karisik.length; j++) {
    var blok = document.createElement("button");
    blok.className = "kod-blok-btn";
    blok.id = "kod-blok-" + j;
    blok.innerText = karisik[j];
    blok.setAttribute("draggable", "true");
    blok.setAttribute("ondragstart", "kodSurukleBasla(event)");
    blok.setAttribute("onclick", "kodBlokTikla(this)");
    havuz.appendChild(blok);
  }
}

function kodBlokTikla(blokEl) {
  if (kontrol_edildi_mi) return;
  sesCal("tik");
  var hedef = document.getElementById("kod-dizme-hedef");
  var havuz = document.getElementById("kod-dizme-havuz");

  if (blokEl.parentElement === havuz) {
    blokEl.classList.add("secildi-blok");
    hedef.appendChild(blokEl);
  } else {
    blokEl.classList.remove("secildi-blok");
    havuz.appendChild(blokEl);
  }
  kodDizmeDurumGuncelle();
}

function kodSurukleBasla(event) {
  event.dataTransfer.setData("text/plain", event.target.id);
}

function kodSuruklemeUzerinde(event) {
  event.preventDefault();
  document.getElementById("kod-dizme-hedef").classList.add("uzerinde");
}

function kodHedefeBirak(event) {
  event.preventDefault();
  var hedef = document.getElementById("kod-dizme-hedef");
  hedef.classList.remove("uzerinde");
  if (kontrol_edildi_mi) return;

  var id = event.dataTransfer.getData("text/plain");
  var blokEl = document.getElementById(id);
  if (blokEl) {
    sesCal("tik");
    blokEl.classList.add("secildi-blok");
    hedef.appendChild(blokEl);
    kodDizmeDurumGuncelle();
  }
}

function kodDizmeDurumGuncelle() {
  var hedef = document.getElementById("kod-dizme-hedef");
  var ipucu = document.getElementById("dizme-ipucu");
  var bloklar = hedef.querySelectorAll(".kod-blok-btn");
  var kontrolBtn = document.getElementById("btn-kontrol");

  if (bloklar.length > 0) {
    if (ipucu) ipucu.classList.add("gizli");
    kontrolBtn.classList.remove("pasif");
  } else {
    if (ipucu) ipucu.classList.remove("gizli");
    kontrolBtn.classList.add("pasif");
  }
}

function secenekSec(index) {
  if (kontrol_edildi_mi) return;

  sesCal("tik");
  secilen_secenek_index = index;

  var butonlar = document.querySelectorAll(".secenek-butonu");
  for (var i = 0; i < butonlar.length; i++) {
    if (i === index) {
      butonlar[i].classList.add("secili");
    } else {
      butonlar[i].classList.remove("secili");
    }
  }

  var kontrolBtn = document.getElementById("btn-kontrol");
  kontrolBtn.classList.remove("pasif");

  var soruObj = aktif_soru_listesi[suanki_soru_index];
  if (soruObj && soruObj.tip === "bosluk") {
    var boslukEl = document.getElementById("aktif-kod-bosluk");
    if (boslukEl) {
      boslukEl.innerText = soruObj.secenekler[index];
      boslukEl.classList.add("dolu");
    }
  }
}

function cevabiKontrolEt() {
  if (konu_anlatimi_modu) {
    sesCal("tik");
    testiBaslat();
    return;
  }

  var soruObj = aktif_soru_listesi[suanki_soru_index];
  var altBar = document.getElementById("quiz-alt-paneli");
  var bildirimAlani = document.getElementById("quiz-bildirim-alani");
  var bildirimBaslik = document.getElementById("bildirim-baslik");
  var bildirimAciklama = document.getElementById("bildirim-aciklama");
  var ikonAlani = document.getElementById("bildirim-ikon-alani");
  var kontrolBtn = document.getElementById("btn-kontrol");
  var atlaBtn = document.getElementById("btn-atla");

  if (kontrol_edildi_mi) {
    sesCal("tik");
    suanki_soru_index++;

    if (suanki_soru_index >= aktif_soru_listesi.length) {
      dersiBitir();
    } else {
      soruyuEkranaBas();
    }
    return;
  }

  if (soruObj.tip === "sirala") {
    var hedef = document.getElementById("kod-dizme-hedef");
    var secilenBloklar = hedef.querySelectorAll(".kod-blok-btn");
    if (secilenBloklar.length === 0) {
      siteModalAc({
        baslik: "Kod Bloklarını Diz",
        mesaj: "Devam edebilmek için lütfen kod bloklarını yukarıdaki alana sıraya diz.",
        tip: "uyari",
        butonMetni: "ANLADIM"
      });
      return;
    }

    kontrol_edildi_mi = true;
    atlaBtn.classList.add("gizli");
    bildirimAlani.classList.remove("gizli");

    var kullaniciKodu = "";
    for (var b = 0; b < secilenBloklar.length; b++) {
      kullaniciKodu += secilenBloklar[b].innerText;
    }
    var dogruKod = soruObj.parcalar.join("");

    if (kullaniciKodu === dogruKod) {
      sesCal("dogru");
      altBar.className = "quiz-alt-bar dogru-durum";
      ikonAlani.innerHTML = '<svg width="40" height="40" viewBox="0 0 24 24" fill="#58cc02"><circle cx="12" cy="12" r="10" fill="#ffffff"/><path d="M9 12l2 2 4-4" stroke="#58cc02" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      bildirimBaslik.innerText = "Harikasın! Kodu Doğru Dizdin!";
      bildirimAciklama.innerText = soruObj.aciklama;
      kontrolBtn.innerText = "DEVAM ET";
    } else {
      sesCal("yanlis");
      altBar.className = "quiz-alt-bar yanlis-durum";
      ikonAlani.innerHTML = '<svg width="40" height="40" viewBox="0 0 24 24" fill="#ff4b4b"><circle cx="12" cy="12" r="10" fill="#ffffff"/><line x1="15" y1="9" x2="9" y2="15" stroke="#ea2b2b" stroke-width="2.5" stroke-linecap="round"/><line x1="9" y1="9" x2="15" y2="15" stroke="#ea2b2b" stroke-width="2.5" stroke-linecap="round"/></svg>';
      bildirimBaslik.innerText = "Doğru Sıra: " + dogruKod;
      bildirimAciklama.innerText = soruObj.aciklama;
      kontrolBtn.innerText = "ANLADIM";

      kullanici_can--;
      if (kullanici_can < 0) kullanici_can = 0;
      document.getElementById("stat-can").innerText = kullanici_can;
      document.getElementById("quiz-can-sayi").innerText = kullanici_can;
      verileriKaydet();
    }
    return;
  }

  if (secilen_secenek_index === null) {
    siteModalAc({
      baslik: "Seçenek İşaretle",
      mesaj: "Devam edebilmek için lütfen şıklardan birini seçin.",
      tip: "uyari",
      butonMetni: "ANLADIM"
    });
    return;
  }

  kontrol_edildi_mi = true;
  atlaBtn.classList.add("gizli");
  var ipucuBtn = document.getElementById("btn-ipucu");
  if (ipucuBtn) {
    ipucuBtn.classList.add("gizli");
  }
  bildirimAlani.classList.remove("gizli");

  if (secilen_secenek_index === soruObj.dogru) {
    // DOGRU CEVAP
    sesCal("dogru");
    altBar.className = "quiz-alt-bar dogru-durum";
    ikonAlani.innerHTML = '<svg width="40" height="40" viewBox="0 0 24 24" fill="#58cc02"><circle cx="12" cy="12" r="10" fill="#ffffff"/><path d="M9 12l2 2 4-4" stroke="#58cc02" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    bildirimBaslik.innerText = "Harikasın! Doğru Cevap!";
    bildirimAciklama.innerText = soruObj.aciklama;
    kontrolBtn.innerText = "DEVAM ET";
  } else {
    // YANLIS CEVAP
    sesCal("yanlis");
    altBar.className = "quiz-alt-bar yanlis-durum";
    ikonAlani.innerHTML = '<svg width="40" height="40" viewBox="0 0 24 24" fill="#ff4b4b"><circle cx="12" cy="12" r="10" fill="#ffffff"/><line x1="15" y1="9" x2="9" y2="15" stroke="#ea2b2b" stroke-width="2.5" stroke-linecap="round"/><line x1="9" y1="9" x2="15" y2="15" stroke="#ea2b2b" stroke-width="2.5" stroke-linecap="round"/></svg>';
    bildirimBaslik.innerText = "Doğru Cevap: " + soruObj.secenekler[soruObj.dogru];
    bildirimAciklama.innerText = soruObj.aciklama;
    kontrolBtn.innerText = "ANLADIM";

    kullanici_can--;
    if (kullanici_can < 0) kullanici_can = 0;
    document.getElementById("stat-can").innerText = kullanici_can;
    document.getElementById("quiz-can-sayi").innerText = kullanici_can;

    if (kullanici_can === 0) {
      siteModalAc({
        baslik: "Dikkat! Canın Kalmadı",
        mesaj: "Son canını da kaybettin! Dersi tamamlamak için canlarını doldurman gerekebilir.",
        tip: "hata",
        butonMetni: "ANLADIM"
      });
    }
  }
}

function soruAtla() {
  sesCal("tik");
  suanki_soru_index++;
  if (suanki_soru_index >= aktif_soru_listesi.length) {
    dersiBitir();
  } else {
    soruyuEkranaBas();
  }
}

// Dersten cikarken site-ici modal ile onay soruluyor
function dersiKapatOnay() {
  sesCal("tik");
  siteModalAc({
    baslik: "Dersten Çıkmak İstiyor musun?",
    mesaj: "Şimdi çıkarsan bu dersteki ilerlemen kaydedilmeyecek ve başa döneceksin.",
    tip: "uyari",
    iptalMetni: "DEVAM ET",
    butonMetni: "EVET, ÇIK",
    onayCallback: function() {
      document.getElementById("quiz-modali").classList.add("gizli");
      document.documentElement.classList.remove("modal-acik");
      document.body.classList.remove("modal-acik");
    }
  });
}

function dersiBitir() {
  sesCal("kutlama");
  document.getElementById("quiz-modali").classList.add("gizli");
  document.getElementById("tebrik-modali").classList.remove("gizli");

  var kazanilanTp = iksir_aktif_mi ? 30 : 15;
  toplam_tp += kazanilanTp;
  kullanici_elmas += 10;
  gunluk_ders_sayisi += 1;

  document.getElementById("tebrik-tp-deger").innerText = "+" + kazanilanTp + " TP";
  document.getElementById("tebrik-seri-deger").innerText = gun_serisi + " Gün";

  document.getElementById("stat-elmas").innerText = kullanici_elmas;
  gunlukHedefCubugunuGuncelle();
  gorevleriGuncelle(kazanilanTp);
  profilGuncelle();
  liderlikTablosunuCiz();
  verileriKaydet();
}

function gunlukHedefCubugunuGuncelle() {
  var hedefYazisi = document.getElementById("gunluk-hedef-yazisi");
  var hedefBari = document.getElementById("gunluk-hedef-bari");
  var yuzde = Math.min(100, Math.round((gunluk_ders_sayisi / gunluk_hedef) * 100));

  if (gunluk_ders_sayisi >= gunluk_hedef) {
    hedefYazisi.innerText = gunluk_ders_sayisi + " / " + gunluk_hedef + " Ders (Tamamlandı!)";
    hedefBari.style.backgroundColor = "#58cc02";
  } else {
    hedefYazisi.innerText = gunluk_ders_sayisi + " / " + gunluk_hedef + " Ders";
    hedefBari.style.backgroundColor = "#ffc800";
  }
  hedefBari.style.width = yuzde + "%";
}

function gorevleriGuncelle(kazanilanTp) {
  gunluk_tp_sayaci += kazanilanTp;
  var tpYuzde = Math.min(100, Math.round((gunluk_tp_sayaci / 30) * 100));
  var tpBar = document.getElementById("gorev-tp-bar");
  var tpYazi = document.getElementById("gorev-tp-yazi");
  var tpOdul = document.getElementById("gorev-tp-odul");

  if (tpBar && tpYazi && tpOdul) {
    tpBar.style.width = tpYuzde + "%";
    if (gunluk_tp_sayaci >= 30) {
      tpBar.style.backgroundColor = "#58cc02";
      tpYazi.innerText = "Tamamlandı!";
      tpOdul.className = "gorev-odul tamamlandi-odul";
      tpOdul.innerHTML = "<span>Alındı</span>";
      if (!tp_gorev_odulu_alindi) {
        tp_gorev_odulu_alindi = true;
        kullanici_elmas += 10;
        document.getElementById("stat-elmas").innerText = kullanici_elmas;
      }
    } else {
      tpYazi.innerText = gunluk_tp_sayaci + " / 30 TP";
    }
  }

  if (secili_dil === "rust" || secili_dil === "c_cpp") {
    var rustBar = document.getElementById("gorev-rust-bar");
    var rustYazi = document.getElementById("gorev-rust-yazi");
    var rustOdul = document.getElementById("gorev-rust-odul");
    if (rustBar && rustYazi && rustOdul) {
      rustBar.style.width = "100%";
      rustBar.style.backgroundColor = "#58cc02";
      rustYazi.innerText = "1 / 1 Tamamlandı!";
      rustOdul.className = "gorev-odul tamamlandi-odul";
      rustOdul.innerHTML = "<span>Alındı</span>";
      if (!rust_c_gorev_alindi) {
        rust_c_gorev_alindi = true;
        kullanici_elmas += 25;
        document.getElementById("stat-elmas").innerText = kullanici_elmas;
      }
    }
  }
}

function tebrikKapat() {
  sesCal("tik");
  document.getElementById("tebrik-modali").classList.add("gizli");
  document.documentElement.classList.remove("modal-acik");
  document.body.classList.remove("modal-acik");

  if (tamamlanan_dersler.indexOf(suanki_ders_no) === -1) {
    tamamlanan_dersler.push(suanki_ders_no);
  }
  if (suanki_ders_no >= acik_en_yuksek_ders && acik_en_yuksek_ders < 5) {
    acik_en_yuksek_ders = suanki_ders_no + 1;
  }
  yolHaritasiniGuncelle();
  dersAraVeFiltrele();
  verileriKaydet();
}

function adimTikla(dersNo) {
  if (dersNo <= acik_en_yuksek_ders) {
    dersBaslat(dersNo);
  } else {
    kilitliDersUyarisi();
  }
}

function yolHaritasiniGuncelle() {
  var dersAdlari = {
    1: "Giriş",
    2: "Değişkenler",
    3: "Şartlar",
    4: "Döngüler",
    5: "Final Sınavı"
  };

  var yildizSvg = '<span class="adim-yildiz"><i class="ri-star-fill" style="font-size: 28px; color: #ffffff;"></i></span>';
  var aktifIkonSvg = '<span class="adim-ikon"><i class="ri-terminal-box-fill" style="font-size: 28px; color: #ffffff;"></i></span>';
  var kilitIkonSvg = '<span class="adim-ikon"><i class="ri-lock-fill" style="font-size: 24px; color: #a0a0a0;"></i></span>';

  for (var no = 1; no <= 5; no++) {
    var btn = document.getElementById("adim-btn-" + no);
    if (!btn) continue;
    var satir = btn.closest(".adim-satiri");

    if (tamamlanan_dersler.indexOf(no) !== -1) {
      btn.className = "adim-butonu tamamlandi";
      btn.setAttribute("onclick", "dersBaslat(" + no + ")");
      btn.innerHTML = yildizSvg + '<span class="adim-etiket">' + dersAdlari[no] + '</span>';
      if (satir) satir.setAttribute("data-durum", "tamamlandi");
    } else if (no === acik_en_yuksek_ders) {
      btn.className = "adim-butonu aktif";
      btn.setAttribute("onclick", "dersBaslat(" + no + ")");
      btn.innerHTML = aktifIkonSvg + '<div class="basla-baloncugu">BAŞLA</div>';
      if (satir) satir.setAttribute("data-durum", "aktif");
    } else {
      btn.className = (no === 5) ? "adim-butonu kupa kilitli" : "adim-butonu kilitli";
      btn.setAttribute("onclick", "adimTikla(" + no + ")");
      btn.innerHTML = kilitIkonSvg + '<span class="adim-etiket">' + dersAdlari[no] + '</span>';
      if (satir) satir.setAttribute("data-durum", "kilitli");
    }
  }
}

// ===================================================================
// BONUS SANDIK VE KILITLI ADIMLAR (Site Modali ile)
// ===================================================================
function sandikAc() {
  if (sandik_acildi_mi) {
    sesCal("tik");
    siteModalAc({
      baslik: "Sandık Zaten Açıldı",
      mesaj: "Bugünkü bonus hazine sandığından ödülünü zaten aldın. Yarın tekrar kontrol et!",
      tip: "bilgi",
      butonMetni: "TAMAM"
    });
    return;
  }

  sandik_acildi_mi = true;
  sesCal("odul");
  kullanici_elmas += 20;
  document.getElementById("stat-elmas").innerText = kullanici_elmas;
  verileriKaydet();

  var sandikBtn = document.getElementById("adim-btn-sandik");
  if (sandikBtn) {
    sandikBtn.classList.add("tamamlandi");
    sandikBtn.querySelector(".adim-etiket").innerText = "Alındı";
  }

  siteModalAc({
    baslik: "Hazine Sandığı Açıldı!",
    mesaj: "Tebrikler! Günlük bonus sandığından hesabına +20 Elmas eklendi.",
    tip: "sandik",
    butonMetni: "ÖDÜLÜ AL"
  });
}

function kilitliDersUyarisi() {
  sesCal("yanlis");
  siteModalAc({
    baslik: "Ders Kilitli",
    mesaj: "Bu aşamaya geçebilmek için lütfen önceki temel dersleri ve alıştırmaları başarıyla tamamlayın.",
    tip: "kilit",
    butonMetni: "ANLADIM"
  });
}

function rehberGoster() {
  sesCal("tik");
  var dil = dilVerileri[secili_dil];
  siteModalAc({
    baslik: dil.isim + " Kurs Rehberi",
    mesaj: dil.bolumBaslik + "\n" + dil.bolumAciklama + "\n\nHer gün en az bir ders çözerek serinizi koruyabilir ve liderlik tablosunda yükselebilirsiniz.",
    tip: "bilgi",
    butonMetni: "TAMAM"
  });
}

// ===================================================================
// MAGAZA SATIN ALMA ISLEMLERI (Site Modali ile)
// ===================================================================
function urunAl(urunKodu, fiyat) {
  if (kullanici_elmas < fiyat) {
    sesCal("yanlis");
    siteModalAc({
      baslik: "Yetersiz Elmas",
      mesaj: "Bu öğeyi almak için " + fiyat + " elmasa ihtiyacınız var. Daha fazla ders çözerek elmas kazanabilirsiniz.",
      tip: "uyari",
      butonMetni: "ANLADIM"
    });
    return;
  }

  sesCal("dogru");
  kullanici_elmas -= fiyat;
  document.getElementById("stat-elmas").innerText = kullanici_elmas;

  if (urunKodu === "can") {
    kullanici_can = 5;
    document.getElementById("stat-can").innerText = kullanici_can;
    siteModalAc({
      baslik: "Canların Yenilendi!",
      mesaj: "Tüm canların 5/5 olarak dolduruldu. Artık derslerine kaldığın yerden devam edebilirsin.",
      tip: "basari",
      butonMetni: "DEVAM ET"
    });
  } 
  else if (urunKodu === "dondurucu") {
    siteModalAc({
      baslik: "Seri Dondurucu Aktif!",
      mesaj: "Seri dondurucun hazır. Bir gün ders çalışmayı kaçırsan bile serin sıfırlanmayacak.",
      tip: "basari",
      butonMetni: "TAMAM"
    });
  }
  else if (urunKodu === "iksir") {
    iksir_aktif_mi = true;
    siteModalAc({
      baslik: "2 Kat TP İksiri Aktif!",
      mesaj: "Önümüzdeki 15 dakika boyunca tamamlayacağın her dersten 2 kat fazla deneyim puanı kazanacaksın.",
      tip: "basari",
      butonMetni: "BAŞLA"
    });
  }
  verileriKaydet();
}

// ===================================================================
// PROFIL SAYFASINI GUNCELLEME, AD DEGISTIRME VE SIFIRLAMA
// ===================================================================
function profilGuncelle() {
  document.getElementById("profil-ad").innerText = kullanici_ad;
  document.getElementById("profil-seri").innerText = gun_serisi;
  document.getElementById("profil-toplam-xp").innerText = toplam_tp;
  document.getElementById("profil-can-stat").innerText = kullanici_can;
}

function profilAdiDegistir() {
  sesCal("tik");
  var yeniAd = prompt("Yeni görünen adını yaz:", kullanici_ad);
  if (yeniAd && yeniAd.trim().length > 0) {
    kullanici_ad = yeniAd.trim();
    tumArayuzuSenkronizeEt();
    liderlikTablosunuCiz();
    verileriKaydet();
  }
}

function ilerlemeyiSifirlaOnay() {
  sesCal("tik");
  siteModalAc({
    baslik: "İlerlemeyi Sıfırla?",
    mesaj: "Bu hesaptaki ders ilerlemen, puanların ve elmasların başlangıç durumuna döndürülecek. Emin misin?",
    tip: "uyari",
    iptalMetni: "VAZGEÇ",
    butonMetni: "EVET, SIFIRLA",
    onayCallback: function() {
      if (aktif_kullanici_anahtari && aktif_kullanici_anahtari !== "misafir") {
        var hesaplar = hesaplariGetir();
        var sifre = hesaplar[aktif_kullanici_anahtari] ? hesaplar[aktif_kullanici_anahtari].sifre : "";
        hesaplar[aktif_kullanici_anahtari] = varsayilanKullaniciVerisi(kullanici_ad, "python", sifre);
        hesaplariKaydet(hesaplar);
      } else {
        localStorage.removeItem(KAYIT_ANAHTARI);
      }
      location.reload();
    }
  });
}

// ===================================================================
// ARAMA VE DURUM FILTRELEME (OGREN SEKMESI)
// ===================================================================
function dersDurumuFiltrele(durum, tiklananBtn) {
  sesCal("tik");
  aktif_durum_filtresi = durum;

  var butonlar = document.querySelectorAll("#ders-filtre-butonlari .filtre-btn");
  for (var i = 0; i < butonlar.length; i++) {
    butonlar[i].classList.remove("aktif");
  }
  if (tiklananBtn) {
    tiklananBtn.classList.add("aktif");
  }

  dersAraVeFiltrele();
}

function aramayiTemizle() {
  sesCal("tik");
  var input = document.getElementById("ders-arama-kutusu");
  if (input) {
    input.value = "";
  }
  dersAraVeFiltrele();
}

function dersDurumunuGetir(dersNo) {
  if (tamamlanan_dersler.indexOf(dersNo) !== -1) {
    return "tamamlandi";
  }
  if (dersNo <= acik_en_yuksek_ders) {
    return "acik";
  }
  return "kilitli";
}

function dersAraVeFiltrele() {
  var input = document.getElementById("ders-arama-kutusu");
  var temizleBtn = document.getElementById("arama-temizle-btn");
  var yolHaritasi = document.getElementById("yol-haritasi-kutusu");
  var sonucAlani = document.getElementById("arama-sonuc-alani");

  if (!input || !yolHaritasi || !sonucAlani) return;

  var aranan = input.value.trim().toLocaleLowerCase("tr-TR");

  if (temizleBtn) {
    if (aranan.length > 0) {
      temizleBtn.classList.remove("gizli");
    } else {
      temizleBtn.classList.add("gizli");
    }
  }

  // Arama yoksa ve filtre 'tumu' ise normal yol haritasini goster
  if (aranan === "" && aktif_durum_filtresi === "tumu") {
    yolHaritasi.classList.remove("gizli");
    sonucAlani.classList.add("gizli");
    sonucAlani.innerHTML = "";
    return;
  }

  yolHaritasi.classList.add("gizli");
  sonucAlani.classList.remove("gizli");
  sonucAlani.innerHTML = "";

  var suankiDilAdi = dilVerileri[secili_dil].isim;
  var dersListesi = [
    { no: 1, ad: "Ders 1: Giriş & Merhaba Dünya", aciklama: suankiDilAdi + " temel giriş dersi" },
    { no: 2, ad: "Ders 2: Değişkenler", aciklama: suankiDilAdi + " değişken tanımlama ve veri tipleri" },
    { no: 3, ad: "Ders 3: Şartlar (Koşullar)", aciklama: suankiDilAdi + " karar yapıları ve koşul blokları" },
    { no: 4, ad: "Ders 4: Döngüler", aciklama: suankiDilAdi + " tekrarlayan işlemler ve döngü mantığı" },
    { no: 5, ad: "Ders 5: Bölüm Final Sınavı", aciklama: suankiDilAdi + " bölüm sonu değerlendirme testi" }
  ];

  var bulunanlar = [];

  // 1. Secili dildeki ders adimlarini kontrol et
  for (var i = 0; i < dersListesi.length; i++) {
    var ders = dersListesi[i];
    var durum = dersDurumunuGetir(ders.no);
    var durumUyuyor = (aktif_durum_filtresi === "tumu" || durum === aktif_durum_filtresi);
    var metinUyuyor = (
      aranan === "" ||
      ders.ad.toLocaleLowerCase("tr-TR").indexOf(aranan) !== -1 ||
      ders.aciklama.toLocaleLowerCase("tr-TR").indexOf(aranan) !== -1
    );

    if (durumUyuyor && metinUyuyor) {
      bulunanlar.push({
        dilKodu: secili_dil,
        dilAdi: suankiDilAdi,
        dersNo: ders.no,
        baslik: ders.ad,
        aciklama: ders.aciklama,
        durum: durum
      });
    }
  }

  // 2. Arama metni varsa diger dillerdeki konu ve sorulari da ara
  if (aranan !== "") {
    var dilKodlari = Object.keys(dilVerileri);
    for (var k = 0; k < dilKodlari.length; k++) {
      var kod = dilKodlari[k];
      if (kod === secili_dil) continue;

      var veri = dilVerileri[kod];
      var dilMetni = (veri.isim + " " + veri.bolumBaslik + " " + veri.bolumAciklama).toLocaleLowerCase("tr-TR");
      var soruMetni = "";
      for (var s = 0; s < veri.sorular.length; s++) {
        soruMetni += " " + veri.sorular[s].kategori + " " + veri.sorular[s].soru;
      }
      soruMetni = soruMetni.toLocaleLowerCase("tr-TR");

      if (dilMetni.indexOf(aranan) !== -1 || soruMetni.indexOf(aranan) !== -1) {
        if (aktif_durum_filtresi === "tumu" || aktif_durum_filtresi === "acik") {
          bulunanlar.push({
            dilKodu: kod,
            dilAdi: veri.isim,
            dersNo: 2,
            baslik: veri.isim + " - " + veri.bolumBaslik,
            aciklama: veri.bolumAciklama,
            durum: "acik"
          });
        }
      }
    }
  }

  if (bulunanlar.length === 0) {
    sonucAlani.innerHTML = '<div class="arama-bos-durum">Aramanıza veya seçili filtreye uygun ders bulunamadı.</div>';
    return;
  }

  var durumEtiketleri = {
    tamamlandi: "Tamamlandı",
    acik: "Açık",
    kilitli: "Kilitli"
  };

  for (var b = 0; b < bulunanlar.length; b++) {
    var oge = bulunanlar[b];
    var kart = document.createElement("div");
    kart.className = "sonuc-karti";

    var sol = document.createElement("div");
    sol.className = "sonuc-sol";

    var ustEtiket = document.createElement("div");
    ustEtiket.className = "sonuc-ust-etiket";

    var dilRozet = document.createElement("span");
    dilRozet.className = "sonuc-dil-rozeti";
    dilRozet.innerText = oge.dilAdi;

    var durumRozet = document.createElement("span");
    durumRozet.className = "sonuc-durum-rozeti " + oge.durum;
    durumRozet.innerText = durumEtiketleri[oge.durum];

    ustEtiket.appendChild(dilRozet);
    ustEtiket.appendChild(durumRozet);

    var baslik = document.createElement("div");
    baslik.className = "sonuc-baslik";
    baslik.innerText = oge.baslik;

    var aciklama = document.createElement("div");
    aciklama.className = "sonuc-aciklama";
    aciklama.innerText = oge.aciklama;

    sol.appendChild(ustEtiket);
    sol.appendChild(baslik);
    sol.appendChild(aciklama);

    var gitBtn = document.createElement("button");
    if (oge.durum === "kilitli") {
      gitBtn.className = "sonuc-git-btn kilitli-btn";
      gitBtn.innerText = "Kilitli";
      gitBtn.onclick = function() {
        kilitliDersUyarisi();
      };
    } else {
      gitBtn.className = "sonuc-git-btn";
      gitBtn.innerText = oge.durum === "tamamlandi" ? "Tekrar Et" : "Başla";
      gitBtn.onclick = (function(hedefDil, hedefDers) {
        return function() {
          if (hedefDil !== secili_dil) {
            dilSec(hedefDil, true);
          }
          dersBaslat(hedefDers);
        };
      })(oge.dilKodu, oge.dersNo);
    }

    kart.appendChild(sol);
    kart.appendChild(gitBtn);
    sonucAlani.appendChild(kart);
  }
}

// ===================================================================
// GERCEK LIDERLIK TABLOSU (KAYITLI KULLANICILARDAN OLUSTURULUR)
// ===================================================================
function avatarHarfleriAl(isim) {
  var parcalar = (isim || "KL").trim().split(/\s+/);
  if (parcalar.length >= 2) {
    return (parcalar[0][0] + parcalar[1][0]).toUpperCase();
  }
  return isim.slice(0, 2).toUpperCase();
}

function liderlikTablosunuCiz() {
  var kutu = document.getElementById("liderlik-kutusu");
  if (!kutu) return;

  var hesaplar = hesaplariGetir();
  var gercekListe = [];
  var anahtarlar = Object.keys(hesaplar);

  for (var i = 0; i < anahtarlar.length; i++) {
    var k = anahtarlar[i];
    var h = hesaplar[k];
    var bizMi = (k === aktif_kullanici_anahtari);
    var dilAdi = (dilVerileri[h.secili_dil] ? dilVerileri[h.secili_dil].isim : "Python");

    gercekListe.push({
      ad: bizMi ? (h.ad + " (Sen)") : h.ad,
      avatar: bizMi ? "SEN" : avatarHarfleriAl(h.ad),
      rozet: bizMi ? "rozet-sen" : "rozet-diger",
      dil: dilAdi,
      etiket: dilAdi + " Kursu",
      tp: bizMi ? toplam_tp : (h.toplam_tp || 0),
      bizMi: bizMi
    });
  }

  // Eger misafir modundaysak veya hic kayit yoksa misafir kullaniciyi da ekle
  if (aktif_kullanici_anahtari === "misafir") {
    var aktifDilAdi = dilVerileri[secili_dil] ? dilVerileri[secili_dil].isim : "Python";
    gercekListe.push({
      ad: kullanici_ad + " (Sen)",
      avatar: "SEN",
      rozet: "rozet-sen",
      dil: aktifDilAdi,
      etiket: aktifDilAdi + " Kursu",
      tp: toplam_tp,
      bizMi: true
    });
  }

  // Sag paneldeki gercek sirayi guncelle (her zaman TP'ye gore)
  var genelSirali = gercekListe.slice().sort(function(a, b) {
    return b.tp - a.tp;
  });
  for (var g = 0; g < genelSirali.length; g++) {
    if (genelSirali[g].bizMi) {
      var sagSiraEl = document.getElementById("sag-lig-sirasi");
      if (sagSiraEl) {
        sagSiraEl.innerText = "Toplam " + genelSirali.length + " kullanıcı arasında " + (g + 1) + ". sıradasın";
      }
      break;
    }
  }

  var siralaSecim = document.getElementById("liderlik-sirala");
  var filtreSecim = document.getElementById("liderlik-filtre");
  var siralamaTipi = siralaSecim ? siralaSecim.value : "tp-azalan";
  var secilenDilFiltre = filtreSecim ? filtreSecim.value : "tumu";

  // Filtreleme
  var liste = gercekListe.filter(function(k) {
    if (secilenDilFiltre === "tumu") return true;
    return k.dil === secilenDilFiltre;
  });

  // Siralama
  liste.sort(function(a, b) {
    if (siralamaTipi === "tp-artan") {
      return a.tp - b.tp;
    } else if (siralamaTipi === "isim-az") {
      return a.ad.localeCompare(b.ad, "tr");
    }
    return b.tp - a.tp;
  });

  kutu.innerHTML = "";

  if (liste.length === 0) {
    kutu.innerHTML = '<div class="arama-bos-durum">Bu dil filtresine uygun kayıtlı kullanıcı bulunamadı.</div>';
    return;
  }

  for (var idx = 0; idx < liste.length; idx++) {
    var kisi = liste[idx];
    var satir = document.createElement("div");
    var ekstraSinif = "";
    if (kisi.bizMi) {
      ekstraSinif = " biz-satiri";
    } else if (idx === 0 && siralamaTipi === "tp-azalan") {
      ekstraSinif = " derece-1";
    } else if (idx === 1 && siralamaTipi === "tp-azalan") {
      ekstraSinif = " derece-2";
    } else if (idx === 2 && siralamaTipi === "tp-azalan") {
      ekstraSinif = " derece-3";
    }

    satir.className = "lider-satir" + ekstraSinif;
    satir.innerHTML =
      '<span class="sira-no">' + (idx + 1) + '</span>' +
      '<span class="kullanici-avatar ' + kisi.rozet + '">' + kisi.avatar + '</span>' +
      '<div class="kullanici-bilgi">' +
        '<span class="kullanici-ad">' + kisi.ad + '</span>' +
        '<span class="kullanici-dil">' + kisi.etiket + '</span>' +
      '</div>' +
      '<span class="kullanici-xp">' + kisi.tp + ' TP</span>';

    kutu.appendChild(satir);
  }
}

// ===================================================================
// YENI KULLANICI ETKILESIMLERI (IPUCU, KOD KOPYALA, HEDEF, KLAVYE)
// ===================================================================
function ipucuKullan() {
  if (kontrol_edildi_mi || ipucu_kullanildi_mi) return;

  var soruObj = aktif_soru_listesi[suanki_soru_index];
  var butonlar = document.querySelectorAll(".secenek-butonu");
  var elenenSayisi = 0;

  for (var i = 0; i < butonlar.length; i++) {
    if (i !== soruObj.dogru && elenenSayisi < 2) {
      butonlar[i].classList.add("elendi");
      butonlar[i].classList.remove("secili");
      if (secilen_secenek_index === i) {
        secilen_secenek_index = null;
        document.getElementById("btn-kontrol").classList.add("pasif");
      }
      elenenSayisi++;
    }
  }

  ipucu_kullanildi_mi = true;
  sesCal("tik");

  var ipucuBtn = document.getElementById("btn-ipucu");
  if (ipucuBtn) {
    ipucuBtn.classList.add("kullanildi");
    ipucuBtn.disabled = true;
  }
}

function koduKopyala() {
  var kodEl = document.getElementById("soru-kod-icerik");
  var btn = document.getElementById("kod-kopyala-btn");
  if (!kodEl || !btn) return;

  var metin = kodEl.innerText;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(metin);
  } else {
    var gecici = document.createElement("textarea");
    gecici.value = metin;
    document.body.appendChild(gecici);
    gecici.select();
    document.execCommand("copy");
    document.body.removeChild(gecici);
  }

  sesCal("tik");
  btn.innerText = "Kopyalandı!";
  btn.classList.add("kopyalandi");
  setTimeout(function() {
    btn.innerText = "Kopyala";
    btn.classList.remove("kopyalandi");
  }, 1500);
}

function gunlukHedefPanelAcKapat() {
  sesCal("tik");
  var panel = document.getElementById("gunluk-hedef-secici");
  if (panel) {
    panel.classList.toggle("gizli");
  }
}

function gunlukHedefAyarla(yeniHedef) {
  sesCal("tik");
  gunluk_hedef = yeniHedef;

  var butonlar = document.querySelectorAll(".hedef-secenek-btn");
  for (var i = 0; i < butonlar.length; i++) {
    butonlar[i].classList.remove("aktif");
    if (parseInt(butonlar[i].innerText, 10) === yeniHedef) {
      butonlar[i].classList.add("aktif");
    }
  }

  gunlukHedefCubugunuGuncelle();
  verileriKaydet();
  var panel = document.getElementById("gunluk-hedef-secici");
  if (panel) {
    panel.classList.add("gizli");
  }
}

document.addEventListener("keydown", function(event) {
  var quizModal = document.getElementById("quiz-modali");
  var bilgiModal = document.getElementById("site-bilgi-modali");
  if (!quizModal || quizModal.classList.contains("gizli")) return;
  if (bilgiModal && !bilgiModal.classList.contains("gizli")) return;

  if (event.key >= "1" && event.key <= "4") {
    var idx = parseInt(event.key, 10) - 1;
    var butonlar = document.querySelectorAll(".secenek-butonu");
    if (butonlar[idx] && !butonlar[idx].classList.contains("elendi")) {
      secenekSec(idx);
    }
  } else if (event.key === "Enter") {
    if (konu_anlatimi_modu || kontrol_edildi_mi || secilen_secenek_index !== null) {
      cevabiKontrolEt();
    }
  } else if (event.key === "Escape") {
    dersiKapatOnay();
  }
});

// ===================================================================
// GIRIS YAP / KAYIT OL / CIKIS SISTEMI
// ===================================================================
function girisModalAc() {
  var modal = document.getElementById("giris-modali");
  var hataEl = document.getElementById("giris-hata-mesaji");
  if (hataEl) {
    hataEl.classList.add("gizli");
    hataEl.innerText = "";
  }
  if (modal) {
    modal.classList.remove("gizli");
    document.documentElement.classList.add("modal-acik");
    document.body.classList.add("modal-acik");
  }
}

function girisModalKapat() {
  var modal = document.getElementById("giris-modali");
  if (modal) {
    modal.classList.add("gizli");
    document.documentElement.classList.remove("modal-acik");
    document.body.classList.remove("modal-acik");
  }
}

function girisSekmesiDegistir(sekme) {
  sesCal("tik");
  giris_modali_sekme = sekme;

  var girisBtn = document.getElementById("sekme-giris-btn");
  var kayitBtn = document.getElementById("sekme-kayit-btn");
  var dilGrubu = document.getElementById("kayit-dil-grubu");
  var submitBtn = document.getElementById("giris-submit-btn");
  var hataEl = document.getElementById("giris-hata-mesaji");

  if (hataEl) {
    hataEl.classList.add("gizli");
    hataEl.innerText = "";
  }

  if (sekme === "kayit") {
    girisBtn.classList.remove("aktif");
    kayitBtn.classList.add("aktif");
    dilGrubu.classList.remove("gizli");
    submitBtn.innerText = "KAYIT OL VE BAŞLA";
  } else {
    kayitBtn.classList.remove("aktif");
    girisBtn.classList.add("aktif");
    dilGrubu.classList.add("gizli");
    submitBtn.innerText = "GİRİŞ YAP";
  }
}

function girisHataGoster(mesaj) {
  var hataEl = document.getElementById("giris-hata-mesaji");
  if (hataEl) {
    hataEl.innerText = mesaj;
    hataEl.classList.remove("gizli");
  }
}

function girisFormuGonder(event) {
  event.preventDefault();
  var adInput = document.getElementById("giris-kullanici-adi");
  var sifreInput = document.getElementById("giris-sifre");
  var dilInput = document.getElementById("kayit-baslangic-dili");

  var girilenAd = adInput ? adInput.value.trim() : "";
  var sifre = sifreInput ? sifreInput.value : "";
  var anahtar = girilenAd.toLocaleLowerCase("tr-TR");

  if (girilenAd.length < 2) {
    girisHataGoster("Kullanıcı adı en az 2 karakter olmalıdır.");
    return;
  }
  if (sifre.length < 4) {
    girisHataGoster("Şifre en az 4 karakter olmalıdır.");
    return;
  }

  var hesaplar = hesaplariGetir();

  if (giris_modali_sekme === "kayit") {
    if (hesaplar[anahtar]) {
      girisHataGoster("Bu kullanıcı adı zaten alınmış. Başka bir ad seç veya giriş yap.");
      return;
    }
    var baslangicDili = dilInput ? dilInput.value : "python";
    hesaplar[anahtar] = varsayilanKullaniciVerisi(girilenAd, baslangicDili, sifre);
    hesaplariKaydet(hesaplar);
  } else {
    if (!hesaplar[anahtar] || hesaplar[anahtar].sifre !== sifre) {
      girisHataGoster("Kullanıcı adı veya şifre hatalı!");
      return;
    }
  }

  sesCal("dogru");
  aktif_kullanici_anahtari = anahtar;
  localStorage.setItem(AKTIF_OTURUM_ANAHTARI, anahtar);
  paketiDegiskenlereYukle(hesaplar[anahtar]);

  girisModalKapat();
  if (adInput) adInput.value = "";
  if (sifreInput) sifreInput.value = "";

  dilSec(secili_dil, true);
  tumArayuzuSenkronizeEt();
  liderlikTablosunuCiz();
}

function misafirDevamEt() {
  sesCal("tik");
  aktif_kullanici_anahtari = "misafir";
  localStorage.setItem(AKTIF_OTURUM_ANAHTARI, "misafir");
  verileriYukle();
  girisModalKapat();
  dilSec(secili_dil, true);
  tumArayuzuSenkronizeEt();
  liderlikTablosunuCiz();
}

function cikisYap() {
  sesCal("tik");
  verileriKaydet();
  localStorage.removeItem(AKTIF_OTURUM_ANAHTARI);
  aktif_kullanici_anahtari = "misafir";
  paketiDegiskenlereYukle(varsayilanKullaniciVerisi("Misafir Öğrenci", "python"));
  dilSec("python", true);
  tumArayuzuSenkronizeEt();
  liderlikTablosunuCiz();
  girisSekmesiDegistir("giris");
  girisModalAc();
}

// ===================================================================
// SAYFA ILK ACILDIGINDA CALISAN KODLAR
// ===================================================================
function tumArayuzuSenkronizeEt() {
  document.getElementById("stat-ates").innerText = gun_serisi;
  document.getElementById("stat-elmas").innerText = kullanici_elmas;
  document.getElementById("stat-can").innerText = kullanici_can;

  var solAdEl = document.getElementById("sol-aktif-kullanici");
  var solBtnEl = document.getElementById("sol-hesap-btn");
  if (solAdEl && solBtnEl) {
    solAdEl.innerText = kullanici_ad;
    solBtnEl.innerText = (aktif_kullanici_anahtari === "misafir") ? "Giriş / Kayıt" : "Hesap";
  }

  var sandikBtn = document.getElementById("adim-btn-sandik");
  if (sandikBtn) {
    if (sandik_acildi_mi) {
      sandikBtn.classList.add("tamamlandi");
      sandikBtn.querySelector(".adim-etiket").innerText = "Alındı";
    } else {
      sandikBtn.classList.remove("tamamlandi");
      sandikBtn.querySelector(".adim-etiket").innerText = "+20 Elmas";
    }
  }

  var hedefBtnler = document.querySelectorAll(".hedef-secenek-btn");
  for (var i = 0; i < hedefBtnler.length; i++) {
    hedefBtnler[i].classList.remove("aktif");
    if (parseInt(hedefBtnler[i].innerText, 10) === gunluk_hedef) {
      hedefBtnler[i].classList.add("aktif");
    }
  }

  gunlukHedefCubugunuGuncelle();
  gorevleriGuncelle(0);
  profilGuncelle();
}

// ===================================================================
// KODLINGO YAPAY ZEKA ASISTANI (CANLI AI + AKILLI YEDEK MOTOR)
// ===================================================================
function yerelAiYanitiOlustur(soruMetni, baglamNotu) {
  var s = (soruMetni + " " + (baglamNotu || "")).toLocaleLowerCase("tr-TR");
  var aktifDil = dilVerileri[secili_dil] ? dilVerileri[secili_dil].isim : "Python";

  if (s.indexOf("print") !== -1 || s.indexOf("yazı bastır") !== -1 || s.indexOf("ekrana") !== -1) {
    return "Ekrana çıktı vermek için çıktı komutunu kullanmalısın. Python'da bu iş için print(\"Metin\") fonksiyonu kullanılır; yazdırılacak metinler tırnak içine alınır.";
  }
  if (s.indexOf("değişken") !== -1 || s.indexOf("toplan") !== -1 || s.indexOf("true") !== -1 || s.indexOf("false") !== -1) {
    return "Değişkenler verileri saklayan kutular gibidir:\n- Sayılar doğrudan toplanabilir (ör. 10 + 5 = 15).\n- True / False değerleri mantıksal (bool) veri tipidir ve Python'da baş harfi büyük yazılır.";
  }
  if (s.indexOf("döngü") !== -1 || s.indexOf("for") !== -1 || s.indexOf("range") !== -1) {
    return "Döngüler aynı işlemi tekrar tekrar yazmadan çalıştırmamızı sağlar.\n\nÖrnek (" + aktifDil + " / Python):\nfor i in range(3):\n    print(\"Merhaba!\")\n\nBu kod ekrana 3 kez 'Merhaba!' yazar.";
  }
  if (s.indexOf("if") !== -1 || s.indexOf("else") !== -1 || s.indexOf("şart") !== -1 || s.indexOf("koşul") !== -1) {
    return "if / else yapısı karar vermek için kullanılır:\n- 'if' şartı doğruysa ilk blok çalışır.\n- Yanlışsa 'else' bloğu çalışır.\n\nÖrnek:\nyas = 20\nif yas >= 18:\n    print(\"Yetişkin\")\nelse:\n    print(\"Çocuk\")";
  }
  if (s.indexOf("html") !== -1 || s.indexOf("css") !== -1 || s.indexOf("<h1>") !== -1 || s.indexOf("flex") !== -1) {
    return "HTML web sayfasının iskeletini (örneğin en büyük başlık için <h1> etiketini) oluşturur. CSS ise bu iskeletin rengini ve yerleşimini (örneğin esnek kutu için display: flex) düzenler.";
  }
  if (s.indexOf("pratik soru") !== -1 || s.indexOf("soru sor") !== -1) {
    return "İşte " + aktifDil + " için başlangıç sorusu:\n\nSoru: Ekrana yazı yazdırmak için hangi komut kullanılır?\nÖrnek: ???(\"KodLingo\")\n\n(İpucu: 'print' veya 'println!' gibi çıktı komutlarını düşün!)";
  }
  return "Şu an " + aktifDil + " kursundasın! Kod yazarken önce küçük adımlarla başla: değişken tanımla, ekrana yazdır ve if/döngü kalıplarını dene. Belirli bir konu (ör. döngü, if, değişken, HTML) sorarsan örnek kodla açıklayabilirim.";
}

function yapayZekayaSor(kullaniciSorusu, baglamNotu, callback) {
  var aktifDil = dilVerileri[secili_dil] ? dilVerileri[secili_dil].isim : "Python";
  var sistemMesaji = "Sen KodLingo kodlama öğrenme platformunun yapay zekâ asistanısın. " +
    "Kullanıcı şu an " + aktifDil + " çalışıyor. Kısa, samimi, sıfırdan başlayanların anlayacağı şekilde Türkçe yanıt ver." +
    (baglamNotu ? " Bağlam: " + baglamNotu : "");

  var bitti = false;
  var zamanAsimi = setTimeout(function() {
    if (!bitti) {
      bitti = true;
      callback(yerelAiYanitiOlustur(kullaniciSorusu, baglamNotu));
    }
  }, 9000);

  fetch("https://text.pollinations.ai/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai",
      messages: [
        { role: "system", content: sistemMesaji },
        { role: "user", content: kullaniciSorusu }
      ]
    })
  })
    .then(function(res) {
      if (!res.ok) throw new Error("API hatasi");
      return res.text();
    })
    .then(function(yanit) {
      if (bitti) return;
      bitti = true;
      clearTimeout(zamanAsimi);
      var temiz = (yanit || "").trim();
      callback(temiz.length > 0 ? temiz : yerelAiYanitiOlustur(kullaniciSorusu));
    })
    .catch(function() {
      if (bitti) return;
      bitti = true;
      clearTimeout(zamanAsimi);
      callback(yerelAiYanitiOlustur(kullaniciSorusu, baglamNotu));
    });
}

function aiMesajBalonuEkle(gonderenTipi, etiket, metin) {
  var akis = document.getElementById("ai-sohbet-akisi");
  if (!akis) return null;

  var kapsayici = document.createElement("div");
  kapsayici.className = "ai-mesaj " + gonderenTipi;

  var etiketEl = document.createElement("div");
  etiketEl.className = "ai-mesaj-etiket";
  etiketEl.innerText = etiket;

  var balonEl = document.createElement("div");
  balonEl.className = "ai-mesaj-balon";
  balonEl.innerText = metin;

  kapsayici.appendChild(etiketEl);
  kapsayici.appendChild(balonEl);
  akis.appendChild(kapsayici);
  akis.scrollTop = akis.scrollHeight;
  return balonEl;
}

function aiPenceresiniAcKapat() {
  sesCal("tik");
  var pencere = document.getElementById("ai-float-pencere");
  if (!pencere) return;
  pencere.classList.toggle("gizli");
  if (!pencere.classList.contains("gizli")) {
    var input = document.getElementById("ai-mesaj-input");
    if (input) input.focus();
  }
}

function aiHizliSor(metin) {
  var input = document.getElementById("ai-mesaj-input");
  if (input) {
    input.value = metin;
  }
  aiSoruyuGonderMetin(metin);
}

function aiMesajGonder(event) {
  event.preventDefault();
  var input = document.getElementById("ai-mesaj-input");
  if (!input) return;
  var soru = input.value.trim();
  if (!soru) return;
  input.value = "";
  aiSoruyuGonderMetin(soru);
}

function aiSoruyuGonderMetin(soru) {
  sesCal("tik");
  var gonderBtn = document.getElementById("ai-gonder-btn");
  if (gonderBtn) gonderBtn.disabled = true;

  aiMesajBalonuEkle("ai-giden", kullanici_ad, soru);
  var aiBalon = aiMesajBalonuEkle("ai-gelen", "KodLingo AI", "KodLingo AI düşünüyor...");

  yapayZekayaSor(soru, "", function(yanit) {
    if (aiBalon) {
      aiBalon.innerText = yanit;
      var akis = document.getElementById("ai-sohbet-akisi");
      if (akis) akis.scrollTop = akis.scrollHeight;
    }
    if (gonderBtn) gonderBtn.disabled = false;
  });
}

function quizSoruyuAiIleAcikla() {
  sesCal("tik");
  var kutu = document.getElementById("quiz-ai-kutusu");
  var icerik = document.getElementById("quiz-ai-icerik");
  var soruObj = aktif_soru_listesi[suanki_soru_index];
  if (!kutu || !icerik || !soruObj) return;

  kutu.classList.remove("gizli");
  icerik.innerText = "KodLingo AI bu soruyu inceliyor...";

  var soruDetay = "Soru: " + soruObj.soru + (soruObj.kod ? ("\nKod:\n" + soruObj.kod) : "");
  yapayZekayaSor(
    "Bu kodlama sorusunun mantığını sıfırdan başlayan birine 2-3 cümleyle açıkla (doğrudan şık harfi söylemeden yol göster):",
    soruDetay,
    function(yanit) {
      icerik.innerText = yanit;
    }
  );
}

function sidebarBoyutlandirmayiKur() {
  var tutamac = document.getElementById("sidebar-tutamac");
  var sidebar = document.querySelector(".sol-menu");
  if (!tutamac || !sidebar) return;

  function genislikUygula(genislik) {
    document.documentElement.style.setProperty("--sidebar-genislik", genislik + "px");
    if (genislik < 145) {
      sidebar.classList.add("dar");
    } else {
      sidebar.classList.remove("dar");
    }
  }

  var kayitli = parseInt(localStorage.getItem("kodlingo_sidebar_genislik"), 10);
  if (kayitli && kayitli >= 84 && kayitli <= 360) {
    genislikUygula(kayitli);
  }

  var surukleniyor = false;

  tutamac.addEventListener("mousedown", function(e) {
    e.preventDefault();
    surukleniyor = true;
    document.body.classList.add("sidebar-surukleniyor");
  });

  document.addEventListener("mousemove", function(e) {
    if (!surukleniyor) return;
    var yeni = e.clientX;
    if (yeni < 145) {
      genislikUygula(84);
    } else {
      if (yeni < 190) yeni = 190;
      if (yeni > 360) yeni = 360;
      genislikUygula(yeni);
    }
  });

  document.addEventListener("mouseup", function() {
    if (!surukleniyor) return;
    surukleniyor = false;
    document.body.classList.remove("sidebar-surukleniyor");
    var mevcut = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--sidebar-genislik"), 10);
    if (mevcut) {
      localStorage.setItem("kodlingo_sidebar_genislik", mevcut);
    }
  });

  tutamac.addEventListener("dblclick", function() {
    genislikUygula(256);
    localStorage.setItem("kodlingo_sidebar_genislik", 256);
  });
}

window.addEventListener("DOMContentLoaded", function() {
  console.log("KodLingo Web Projesi Basariyla Yuklendi! :)");
  sidebarBoyutlandirmayiKur();
  var oturumVar = verileriYukle();
  dilSec(secili_dil, true);
  tumArayuzuSenkronizeEt();
  liderlikTablosunuCiz();

  if (!oturumVar) {
    girisSekmesiDegistir("giris");
    girisModalAc();
  }
});
