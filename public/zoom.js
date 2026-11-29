(() => {
  const style = document.createElement('style');
  style.textContent = `
    .product-image img { transition: transform .45s cubic-bezier(.2,.7,.2,1); transform-origin:center; cursor:zoom-in; }
    .product-card:hover .product-image img { transform:scale(1.12); }
    .detail-gallery { overflow:visible; }
    .detail-gallery img { cursor:zoom-in; transition:transform .35s ease,filter .35s ease; }
    .detail-gallery img:hover { transform:scale(1.035); filter:brightness(1.03); }
    .excel-photo { cursor:zoom-in; transition:transform .25s ease; }
    .excel-photo:hover { transform:scale(1.12); }
    .image-zoom-modal { position:fixed; inset:0; z-index:3000; display:none; align-items:center; justify-content:center; padding:24px; background:rgba(15,13,12,.92); }
    .image-zoom-modal.open { display:flex; }
    .image-zoom-content { position:relative; display:flex; flex-direction:column; align-items:center; gap:14px; max-width:min(94vw,1100px); max-height:94vh; }
    .image-zoom-content img { max-width:90vw; max-height:78vh; object-fit:contain; transform:scale(var(--zoom,1)); transition:transform .18s ease; cursor:zoom-in; }
    .image-zoom-toolbar { display:flex; align-items:center; gap:10px; color:#fff; font:12px Arial,sans-serif; }
    .image-zoom-toolbar button,.image-zoom-close { border:1px solid #ffffff70; background:#ffffff18; color:#fff; border-radius:22px; min-width:38px; height:36px; cursor:pointer; font-size:18px; }
    .image-zoom-toolbar button:hover,.image-zoom-close:hover { background:#ffffff35; }
    .image-zoom-close { position:absolute; top:-12px; right:-12px; width:40px; height:40px; border-radius:50%; font-size:24px; }
    @media(max-width:600px){.image-zoom-modal{padding:12px}.image-zoom-content img{max-width:94vw;max-height:72vh}.image-zoom-close{top:-8px;right:-5px}}
  `;
  document.head.appendChild(style);
  const modal = document.createElement('div');
  modal.className = 'image-zoom-modal';
  modal.setAttribute('role','dialog'); modal.setAttribute('aria-modal','true'); modal.setAttribute('aria-label','Image zoom viewer');
  modal.innerHTML = `<div class="image-zoom-content"><button class="image-zoom-close" aria-label="Close image zoom">×</button><img alt="Product enlarged view"><div class="image-zoom-toolbar"><button data-zoom="out" aria-label="Zoom out">−</button><span>100%</span><button data-zoom="in" aria-label="Zoom in">+</button><button data-zoom="reset">Reset</button></div></div>`;
  document.body.appendChild(modal);
  const image = modal.querySelector('img'), percent = modal.querySelector('span');
  let zoom = 1;
  const apply = () => { image.style.setProperty('--zoom',zoom); percent.textContent = `${Math.round(zoom*100)}%`; };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow=''; image.src=''; zoom=1; apply(); };
  const open = source => { image.src=source.currentSrc || source.src; image.alt=source.alt || 'Product image'; zoom=1; apply(); modal.classList.add('open'); document.body.style.overflow='hidden'; };
  document.addEventListener('click', event => {
    const target = event.target.closest('.product-image img, .detail-gallery img, .excel-photo');
    if (target) { event.preventDefault(); open(target); }
  });
  modal.querySelector('.image-zoom-close').addEventListener('click',close);
  modal.addEventListener('click',event=>{if(event.target===modal)close();});
  modal.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{
    const action=button.dataset.zoom;
    zoom=action==='in'?Math.min(3,zoom+.25):action==='out'?Math.max(1,zoom-.25):1; apply();
  }));
  modal.addEventListener('wheel',event=>{event.preventDefault();zoom=Math.max(1,Math.min(3,zoom+(event.deltaY<0?.15:-.15)));apply();},{passive:false});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))close();});
})();
