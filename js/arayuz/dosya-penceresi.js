// "TOP SECRET" canavar dosyaları penceresi
class DosyaPenceresi{
  klasorButonunuBagla(){
    Dom.bul(ELEMAN.klasorButonu).onclick=()=>this.pencereyiAc("Back to the case");
  }
  pencereyiAc(butonYazisi,pencereKapaninca){
    const klasorButonu=Dom.bul(ELEMAN.klasorButonu);
    if(klasorButonu){
      klasorButonu.classList.remove("vurgula");
    }
    let canavarKartlari="";
    CANAVAR_LISTESI.forEach((canavar,sira)=>{
      canavarKartlari+=`<div class="mf">${CanavarCizici.canavariCiz(canavar,"f"+sira)}<div><b>${canavar.etiket}</b><p>${canavar.bilgi}</p></div></div>`;
    });
    Dom.bul(ELEMAN.pencereKagidi).innerHTML=`<span class="tag">TOP SECRET · MONSTER FILES</span>${canavarKartlari}<button class="btn" id="${ELEMAN.pencereKapatButonu}">${butonYazisi}</button>`;
    Dom.bul(ELEMAN.pencereArkasi).style.display="flex";
    Dom.bul(ELEMAN.pencereKapatButonu).onclick=()=>{
      this.pencereyiKapat();
      if(pencereKapaninca){
        pencereKapaninca();
      }
    };
  }
  pencereyiKapat(){
    Dom.bul(ELEMAN.pencereArkasi).style.display="none";
  }
  klasoruVurgula(){
    const klasorButonu=Dom.bul(ELEMAN.klasorButonu);
    if(!klasorButonu)return;
    klasorButonu.classList.remove("vurgula");
    void klasorButonu.offsetWidth;
    klasorButonu.classList.add("vurgula");
  }
}
