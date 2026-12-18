// ===================================================================
// KODLINGO YONETIM PANELI (ADMIN PANEL) - CRUD ISLEMLERI
// ===================================================================

var SORU_KAYIT_ANAHTARI = "kodlingo_sorular_v1";
var HESAPLAR_ANAHTARI = "kodlingo_hesaplar_v1";

var dilAdlari = {
  python: "Python",
  java: "Java",
  rust: "Rust",
  c_cpp: "C / C++",
  flutter: "Flutter (Dart)",
  html_css: "HTML & CSS"
};

// Ilk acilista localStorage bossa yuklenecek varsayilan sorular
var varsayilanSorular = [
  {
    id: 101,
    dil: "python",
    dersNo: 1,
    tip: "coktan_secmeli",
    kategori: "Python Giriş",
    soru: "Python'da ekrana yazı bastırmak için hangi fonksiyon kullanılır?",
    kod: "# Ekrana 'Selam Dünya' yazdırmak istiyoruz:\n???(\"Selam Dünya\")",
    secenekler: ["print()", "echo()", "console.log()", "System.out.println()"],
    dogru: 0,
    aciklama: "Python'da konsola yazı print() fonksiyonu ile yazdırılır."
  },
  {
    id: 102,
    dil: "python",
    dersNo: 2,
    tip: "coktan_secmeli",
    kategori: "Python Değişkenleri",
    soru: "Aşağıdaki kod çalıştırıldığında ekranda ne yazar?",
    kod: "sayi1 = 10\nsayi2 = 5\nsonuc = sayi1 + sayi2\nprint(sonuc)",
    secenekler: ["105", "15", "sayi1 + sayi2", "Hata verir"],
    dogru: 1,
    aciklama: "10 ile 5 sayısal olarak toplanınca sonuç 15 olur."
  },
  {
    id: 103,
    dil: "java",
    dersNo: 1,
    tip: "coktan_secmeli",
    kategori: "Java Konsol",
    soru: "Java'da konsola satır yazdırmak için ne yazılır?",
    kod: "public static void main(String[] args) {\n    ???.println(\"KodLingo\");\n}",
    secenekler: ["System.out", "Console.write", "print", "echo"],
    dogru: 0,
    aciklama: "Java'da konsola çıktı System.out.println() ile verilir."
  },
  {
    id: 104,
    dil: "rust",
    dersNo: 1,
    tip: "coktan_secmeli",
    kategori: "Rust Değişkenleri",
    soru: "Rust'ta değişkenler varsayılan olarak nasıldır?",
    kod: "fn main() {\n    let x = 5;\n    x = 6; // Hata verir mi?\n}",
    secenekler: ["Değiştirilemez (Immutable)", "Her zaman değiştirilebilir", "Sadece string olabilir", "Globaldir"],
    dogru: 0,
    aciklama: "Rust'ta 'let' ile tanımlanan değişkenler varsayılan olarak immutable (değiştirilemez) olur."
  },
  {
    id: 105,
    dil: "c_cpp",
    dersNo: 1,
    tip: "coktan_secmeli",
    kategori: "C Dili İşaretçiler",
    soru: "Bir değişkenin bellek adresini tutan özel değişken tipine ne ad verilir?",
    kod: "int sayi = 42;\nint *ptr = &sayi; // ptr nedir?",
    secenekler: ["Pointer (İşaretçi)", "Array", "Float", "Macro"],
    dogru: 0,
    aciklama: "* ile tanımlanan ve & ile adres alan değişkenler pointer'dır."
  },
  {
    id: 106,
    dil: "flutter",
    dersNo: 1,
    tip: "coktan_secmeli",
    kategori: "Flutter Felsefesi",
    soru: "Flutter'da arayüzdeki hemen hemen her şey bir nedir?",
    kod: "// Buton, metin, padding hatta sayfanın kendisi bile...\nclass MyWidget extends StatelessWidget { ... }",
    secenekler: ["Widget", "HTML etiketi", "Activity", "Component"],
    dogru: 0,
    aciklama: "Flutter'ın mottosu 'Everything is a widget' yani her şey bir widget'tır."
  },
  {
    id: 107,
    dil: "html_css",
    dersNo: 1,
    tip: "coktan_secmeli",
    kategori: "HTML Temelleri",
    soru: "Bir sayfadaki en önemli ve en büyük başlık için hangi HTML etiketi kullanılır?",
    kod: "<???>Sitemize Hoş Geldiniz</???>",
    secenekler: ["<h1>", "<header>", "<h6>", "<title>"],
    dogru: 0,
    aciklama: "En büyük ve ana başlık etiketi <h1>'dir."
  }
];

function sorulariGetir() {
  try {
    var ham = localStorage.getItem(SORU_KAYIT_ANAHTARI);
    if (!ham) {
      localStorage.setItem(SORU_KAYIT_ANAHTARI, JSON.stringify(varsayilanSorular));
      return varsayilanSorular.slice();
    }
    return JSON.parse(ham);
  } catch (e) {
    return varsayilanSorular.slice();
  }
}

function sorulariKaydet(liste) {
  localStorage.setItem(SORU_KAYIT_ANAHTARI, JSON.stringify(liste));
}

function yeniBenzersizIdUret(liste) {
  var enBuyuk = 100;
  for (var i = 0; i < liste.length; i++) {
    if (liste[i].id > enBuyuk) {
      enBuyuk = liste[i].id;
    }
  }
  return enBuyuk + 1;
}

// ===================================================================
// DIKEY MENU / BOLUM GECISLERI
// ===================================================================
function panelBolumuAc(bolumAdi) {
  var bolumler = document.querySelectorAll(".panel-bolumu");
  for (var i = 0; i < bolumler.length; i++) {
    bolumler[i].classList.remove("aktif");
  }

  var butonlar = document.querySelectorAll(".admin-nav-btn");
  for (var j = 0; j < butonlar.length; j++) {
    butonlar[j].classList.remove("aktif");
  }

  document.getElementById("bolum-" + bolumAdi).classList.add("aktif");
  document.getElementById("nav-" + bolumAdi).classList.add("aktif");

  var basliklar = {
    dashboard: ["Dashboard", "Platform istatistikleri ve son eklenen ders kayıtları"],
    liste: ["Kayıt Listesi", "Tüm soruları arayabilir, düzenleyebilir veya silebilirsiniz"],
    ekle: ["Kayıt Yönetimi", "Yeni ders sorusu ekleyin veya mevcut kaydı güncelleyin"]
  };

  if (basliklar[bolumAdi]) {
    document.getElementById("sayfa-basligi").innerText = basliklar[bolumAdi][0];
    document.getElementById("sayfa-alt-basligi").innerText = basliklar[bolumAdi][1];
  }

  if (bolumAdi === "dashboard") {
    dashboardGuncelle();
  } else if (bolumAdi === "liste") {
    tabloyuCiz();
  }
}

function yeniKayitFormunuAc() {
  formuSifirla();
  panelBolumuAc("ekle");
}

// ===================================================================
// 1. DASHBOARD (ISTATISTIKLER VE SON EKLENENLER)
// ===================================================================
function dashboardGuncelle() {
  var liste = sorulariGetir();
  document.getElementById("stat-toplam-kayit").innerText = liste.length;

  var kullaniciSayisi = 0;
  try {
    var hesaplar = JSON.parse(localStorage.getItem(HESAPLAR_ANAHTARI) || "{}");
    kullaniciSayisi = Object.keys(hesaplar).length;
  } catch (e) {}
  document.getElementById("stat-kullanici-sayisi").innerText = kullaniciSayisi;

  // En cok soru iceren dili bul
  var sayac = {};
  var enYogunDil = "Python";
  var enYuksek = 0;
  for (var i = 0; i < liste.length; i++) {
    var d = liste[i].dil;
    sayac[d] = (sayac[d] || 0) + 1;
    if (sayac[d] > enYuksek) {
      enYuksek = sayac[d];
      enYogunDil = dilAdlari[d] || d;
    }
  }
  document.getElementById("stat-populer-dil").innerText = enYogunDil;

  // Son eklenen 5 kayit
  var tbody = document.getElementById("son-kayitlar-tbody");
  tbody.innerHTML = "";
  var sonBes = liste.slice().reverse().slice(0, 5);

  if (sonBes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">Henüz kayıt bulunmuyor.</td></tr>';
    return;
  }

  for (var k = 0; k < sonBes.length; k++) {
    var kayit = sonBes[k];
    var tr = document.createElement("tr");

    var tdId = document.createElement("td");
    tdId.innerHTML = '<span class="id-rozet">#' + kayit.id + '</span>';

    var tdDil = document.createElement("td");
    tdDil.innerHTML = '<span class="dil-rozet">' + (dilAdlari[kayit.dil] || kayit.dil) + '</span>';

    var tdKat = document.createElement("td");
    tdKat.innerText = kayit.kategori;

    var tdSoru = document.createElement("td");
    tdSoru.innerText = kayit.soru;

    var tdDogru = document.createElement("td");
    tdDogru.innerText = kayit.secenekler[kayit.dogru] || "-";

    tr.appendChild(tdId);
    tr.appendChild(tdDil);
    tr.appendChild(tdKat);
    tr.appendChild(tdSoru);
    tr.appendChild(tdDogru);
    tbody.appendChild(tr);
  }
}

// ===================================================================
// 2. VERI LISTELEME (READ) VE TABLO ARAMA
// ===================================================================
function tabloyuCiz() {
  var liste = sorulariGetir();
  var arama = (document.getElementById("tablo-arama-input").value || "").trim().toLocaleLowerCase("tr-TR");
  var tbody = document.getElementById("tum-kayitlar-tbody");
  tbody.innerHTML = "";

  var filtreli = [];
  for (var i = 0; i < liste.length; i++) {
    var k = liste[i];
    var dilMetin = (dilAdlari[k.dil] || k.dil).toLocaleLowerCase("tr-TR");
    var birlesik = ("#" + k.id + " " + dilMetin + " " + k.kategori + " " + k.soru).toLocaleLowerCase("tr-TR");
    if (arama === "" || birlesik.indexOf(arama) !== -1) {
      filtreli.push(k);
    }
  }

  document.getElementById("liste-toplam-sayac").innerText = filtreli.length;

  if (filtreli.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#777;">Aramanıza uygun kayıt bulunamadı.</td></tr>';
    return;
  }

  for (var j = 0; j < filtreli.length; j++) {
    var oge = filtreli[j];
    var tr = document.createElement("tr");

    var tdId = document.createElement("td");
    tdId.innerHTML = '<span class="id-rozet">#' + oge.id + '</span>';

    var tdDil = document.createElement("td");
    tdDil.innerHTML = '<span class="dil-rozet">' + (dilAdlari[oge.dil] || oge.dil) + '</span>';

    var tdKat = document.createElement("td");
    tdKat.innerText = oge.kategori;

    var tdSoru = document.createElement("td");
    tdSoru.innerText = oge.soru;

    var tdDogru = document.createElement("td");
    tdDogru.innerText = oge.secenekler[oge.dogru] || "-";

    var tdIslem = document.createElement("td");
    tdIslem.className = "islem-butonlari";

    var duzenleBtn = document.createElement("button");
    duzenleBtn.className = "duzenle-btn";
    duzenleBtn.innerText = "Düzenle";
    duzenleBtn.onclick = (function(id) {
      return function() { kaydiDuzenle(id); };
    })(oge.id);

    var silBtn = document.createElement("button");
    silBtn.className = "sil-btn";
    silBtn.innerText = "Sil";
    silBtn.onclick = (function(id, soru) {
      return function() { silmeOnayiAc(id, soru); };
    })(oge.id, oge.soru);

    tdIslem.appendChild(duzenleBtn);
    tdIslem.appendChild(silBtn);

    tr.appendChild(tdId);
    tr.appendChild(tdDil);
    tr.appendChild(tdKat);
    tr.appendChild(tdSoru);
    tr.appendChild(tdDogru);
    tr.appendChild(tdIslem);
    tbody.appendChild(tr);
  }
}

// ===================================================================
// 3. VERI EKLEME (CREATE) VE GUNCELLEME (UPDATE)
// ===================================================================
function kayitFormuGonder(event) {
  event.preventDefault();

  var idDegeri = document.getElementById("duzenlenen-id").value;
  var dil = document.getElementById("alan-dil").value.trim();
  var kategori = document.getElementById("alan-kategori").value.trim();
  var soru = document.getElementById("alan-soru").value.trim();
  var kod = document.getElementById("alan-kod").value.trim();
  var s1 = document.getElementById("alan-secenek-1").value.trim();
  var s2 = document.getElementById("alan-secenek-2").value.trim();
  var s3 = document.getElementById("alan-secenek-3").value.trim();
  var s4 = document.getElementById("alan-secenek-4").value.trim();
  var dogru = parseInt(document.getElementById("alan-dogru").value, 10);
  var aciklama = document.getElementById("alan-aciklama").value.trim();

  var hataKutusu = document.getElementById("form-hata-kutusu");

  // Zorunlu alan kontrolu
  if (!dil || !kategori || !soru || !kod || !s1 || !s2 || !s3 || !s4 || !aciklama) {
    hataKutusu.innerText = "Lütfen yıldızlı (*) tüm zorunlu alanları eksiksiz doldurun.";
    hataKutusu.classList.remove("gizli");
    return;
  }
  hataKutusu.classList.add("gizli");

  var liste = sorulariGetir();

  if (idDegeri) {
    // GUNCELLEME (UPDATE)
    var hedefId = parseInt(idDegeri, 10);
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].id === hedefId) {
        liste[i].dil = dil;
        liste[i].kategori = kategori;
        liste[i].soru = soru;
        liste[i].kod = kod;
        liste[i].secenekler = [s1, s2, s3, s4];
        liste[i].dogru = dogru;
        liste[i].aciklama = aciklama;
        break;
      }
    }
  } else {
    // YENI KAYIT EKLEME (CREATE)
    var yeniKayit = {
      id: yeniBenzersizIdUret(liste),
      dil: dil,
      dersNo: 1,
      tip: "coktan_secmeli",
      kategori: kategori,
      soru: soru,
      kod: kod,
      secenekler: [s1, s2, s3, s4],
      dogru: dogru,
      aciklama: aciklama
    };
    liste.push(yeniKayit);
  }

  sorulariKaydet(liste);
  formuSifirla();
  dashboardGuncelle();
  panelBolumuAc("liste");
}

function kaydiDuzenle(id) {
  var liste = sorulariGetir();
  var hedef = null;
  for (var i = 0; i < liste.length; i++) {
    if (liste[i].id === id) {
      hedef = liste[i];
      break;
    }
  }
  if (!hedef) return;

  document.getElementById("duzenlenen-id").value = hedef.id;
  document.getElementById("alan-dil").value = hedef.dil;
  document.getElementById("alan-kategori").value = hedef.kategori;
  document.getElementById("alan-soru").value = hedef.soru;
  document.getElementById("alan-kod").value = hedef.kod;
  document.getElementById("alan-secenek-1").value = hedef.secenekler[0] || "";
  document.getElementById("alan-secenek-2").value = hedef.secenekler[1] || "";
  document.getElementById("alan-secenek-3").value = hedef.secenekler[2] || "";
  document.getElementById("alan-secenek-4").value = hedef.secenekler[3] || "";
  document.getElementById("alan-dogru").value = String(hedef.dogru || 0);
  document.getElementById("alan-aciklama").value = hedef.aciklama || "";

  document.getElementById("form-baslik").innerText = "Kaydı Güncelle (#" + hedef.id + ")";
  document.getElementById("form-kaydet-btn").innerText = "Değişiklikleri Kaydet";
  document.getElementById("form-iptal-btn").classList.remove("gizli");
  document.getElementById("form-hata-kutusu").classList.add("gizli");

  panelBolumuAc("ekle");
}

function formuSifirla() {
  document.getElementById("kayit-formu").reset();
  document.getElementById("duzenlenen-id").value = "";
  document.getElementById("form-baslik").innerText = "Yeni Soru Kaydı Ekle";
  document.getElementById("form-kaydet-btn").innerText = "Kaydı Ekle";
  document.getElementById("form-iptal-btn").classList.add("gizli");
  document.getElementById("form-hata-kutusu").classList.add("gizli");
}

// ===================================================================
// 4. VERI SILME (DELETE) - ONAYLI
// ===================================================================
var silinecekId = null;

function silmeOnayiAc(id, soruMetni) {
  silinecekId = id;
  document.getElementById("sil-onay-mesaji").innerText = "#" + id + " numaralı kayıt (\"" + soruMetni + "\") kalıcı olarak silinecek.";
  document.getElementById("sil-onay-modali").classList.remove("gizli");
}

function silmeModaliniKapat() {
  silinecekId = null;
  document.getElementById("sil-onay-modali").classList.add("gizli");
}

document.getElementById("sil-onayla-btn").onclick = function() {
  if (silinecekId === null) return;
  var liste = sorulariGetir();
  var yeniListe = [];
  for (var i = 0; i < liste.length; i++) {
    if (liste[i].id !== silinecekId) {
      yeniListe.push(liste[i]);
    }
  }
  sorulariKaydet(yeniListe);
  silmeModaliniKapat();
  dashboardGuncelle();
  tabloyuCiz();
};

// ===================================================================
// SAYFA ACILISINDA CALISIR
// ===================================================================
window.addEventListener("DOMContentLoaded", function() {
  dashboardGuncelle();
  tabloyuCiz();
});
