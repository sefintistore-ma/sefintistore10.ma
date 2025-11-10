
const state = { lang: localStorage.getItem('lang') || 'ar', phone: '+212679613261' };
function setLang(l){
  state.lang = l; localStorage.setItem('lang', l);
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.dataset.i18n; const txt = i18n[k]?.[l] || ''; if (txt) el.textContent = txt;
  });
  document.querySelectorAll('[data-show]').forEach(el=>{ el.classList.toggle('hide', el.dataset.show !== l); });
  document.querySelectorAll('[data-placeholder]').forEach(el=>{ const k = el.dataset.placeholder; const txt = i18n[k]?.[l] || ''; if (txt) el.setAttribute('placeholder', txt); });
}
function waLink(text=''){ const phone = state.phone.replace(/^\+/, ''); const msg = encodeURIComponent(text || 'السلام عليكم! أود الاستفسار عن منتج من موقع SefintiStore.'); return `https://wa.me/${phone}?text=${msg}`; }
const i18n = {
  hero_title:{ar:'SefintiStore — الجودة وما بعدها',fr:'SefintiStore — Qualité & Au‑delà'},
  hero_sub:{ar:'متجر أنيق لكل ما هو جديد ومميز. اطلب عبر واتساب بسهولة.',fr:'Boutique élégante pour les nouveautés. Commande via WhatsApp facilement.'},
  view_products:{ar:'تصفح المنتجات',fr:'Voir les produits'},
  order_whatsapp:{ar:'اطلب عبر واتساب',fr:'Commander par WhatsApp'},
  features_title:{ar:'لماذا سفينتي ستور؟',fr:'Pourquoi SefintiStore ?'},
  f1:{ar:'اختيارات بعناية',fr:'Sélection soignée'}, f2:{ar:'دفع عند الاستلام',fr:'Paiement à la livraison'}, f3:{ar:'خدمة زبناء سريعة',fr:'Support réactif'},
  products_title:{ar:'منتجاتنا',fr:'Nos Produits'}, contact_title:{ar:'تواصل معنا',fr:'Contactez‑nous'},
  search_placeholder:{ar:'ابحث عن منتج...',fr:'Rechercher un produit...'}
};
function renderProducts(list){
  const wrap = document.getElementById('products'); if (!wrap) return; wrap.innerHTML='';
  list.forEach(p=>{
    const name = state.lang==='ar'?p.name_ar:p.name_fr; const desc = state.lang==='ar'?p.desc_ar:p.desc_fr;
    const card = document.createElement('div'); card.className='card'; card.innerHTML = `
      <img src="assets/images/${p.image}" alt="${name}">
      <div class="p">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <h3 style="margin:6px 0;">${name}</h3><span class="badge">${p.badge}</span>
        </div>
        <p style="margin:4px 0 10px;color:var(--muted)">${desc}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="price">${p.price} د.م</span>
          <a class="btn" href="${waLink('أريد هذا المنتج: ' + name)}" target="_blank">${i18n.order_whatsapp[state.lang]}</a>
        </div>
      </div>`; wrap.appendChild(card);
  });
}
function initSearch(all){
  const input = document.getElementById('search'); if (!input) return;
  input.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    const f = all.filter(p => (p.name_ar + p.name_fr + p.desc_ar + p.desc_fr).toLowerCase().includes(q));
    renderProducts(f);
  });
}
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click', ()=> setLang(b.dataset.lang)));
  setLang(state.lang);
  if (window.PRODUCTS){ renderProducts(window.PRODUCTS); initSearch(window.PRODUCTS); }
});
