// Seçilen cevabı denetler; 3 şıklı aşamalarda ilk hatada ekranda tekrar deneme şansı verir,
// 2. hatada (veya 2 şıklı aşamalarda ilk hatada) Profesör açıklamasına yönlendirir
class CevapKontrolcusu {
  constructor(oyun) {
    this.oyun = oyun;
    this.soruHataSayisi = 0;
    this.gecisZamanlayici = null;
  }

  soruyuSifirla() {
    this.gecisiIptalEt();
    this.soruHataSayisi = 0;
  }

  gecisiIptalEt() {
    if (this.gecisZamanlayici) {
      clearTimeout(this.gecisZamanlayici);
      this.gecisZamanlayici = null;
    }
  }

  bilgiEsigiGetir(asama) {
    return asama.secenekler.length > 2 ? 2 : 1;
  }

  cevabiKontrolEt({
    secilenCevap,
    canavar,
    asama,
    secenekButonlari,
    kontrolButonu,
    tekrarKutusu,
    ipucuButonu,
    secimiSifirla
  }) {
    this.gecisiIptalEt();

    const dogruMu = secilenCevap === canavar[asama.kontrolAnahtari];
    secenekButonlari.forEach(buton => (buton.disabled = true));
    kontrolButonu.disabled = true;
    if (ipucuButonu) ipucuButonu.disabled = true;
    if (tekrarKutusu && tekrarKutusu.querySelectorAll) {
      tekrarKutusu.querySelectorAll("button").forEach(buton => (buton.disabled = true));
    }

    const secilenButon = secenekButonlari.find(buton => buton.dataset.o === secilenCevap);
    secilenButon.classList.add(dogruMu ? "ok" : "no");

    if (dogruMu) {
      this.dogruBildiTepkisi();
      this.gecisZamanlayici = setTimeout(() => {
        this.gecisZamanlayici = null;
        this.oyun.ekranlar.tebrik.ekraniAc();
      }, 1000);
      return;
    }

    this.soruHataSayisi++;
    this.yanlisBildiTepkisi();

    const bilgiGosterilsinMi = this.soruHataSayisi >= this.bilgiEsigiGetir(asama);
    if (bilgiGosterilsinMi) {
      this.gecisZamanlayici = setTimeout(() => {
        this.gecisZamanlayici = null;
        this.yanlisCevabiAcikla(canavar, asama);
      }, 1000);
      return;
    }

    this.gecisZamanlayici = setTimeout(() => {
      this.gecisZamanlayici = null;
      secilenButon.classList.remove("sel", "no");
      secilenButon.classList.add("tried");
      secilenButon.setAttribute("aria-disabled", "true");

      secenekButonlari.forEach(buton => {
        buton.classList.remove("sel");
        if (!buton.classList.contains("tried")) {
          buton.disabled = false;
        }
      });

      if (secimiSifirla) secimiSifirla();
      kontrolButonu.disabled = true;

      if (tekrarKutusu) {
        tekrarKutusu.hidden = false;
        if (tekrarKutusu.querySelectorAll) {
          tekrarKutusu.querySelectorAll("button").forEach(buton => (buton.disabled = false));
        }
      }
      if (ipucuButonu) ipucuButonu.disabled = false;
      this.oyun.dosyaPenceresi.klasoruVurgula();
    }, 650);
  }

  dogruBildiTepkisi() {
    this.oyun.konfeti.konfetiPatlat();
    this.oyun.efektSesleri.dogruCevapSesiCal();
  }

  yanlisBildiTepkisi() {
    this.oyun.durum.hataSayisi++;
    this.oyun.sahne.canavariTitret();
    this.oyun.efektSesleri.yanlisCevapSesiCal();
  }

  yanlisCevabiAcikla(canavar, asama) {
    const oyun = this.oyun;
    const canavarSirasi = oyun.durum.canavarSirasi;
    const sahneNo = asama.yanlisSahneNolari[canavarSirasi];

    oyun.profesor.profesorKonussun(
      asama.yanlisCevapYazisi,
      "Try again",
      () => oyun.ekranlar.soru.ekraniAc(),
      KartListesi.kartlariHtmlYap(asama.kartlar),
      CanavarCizici.canavariCiz(canavar, "w"),
      SesHaritasi.sahneSesiGetir(sahneNo)
    );
  }
}
