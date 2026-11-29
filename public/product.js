const products = [
 {id:1,brand:"SUNDAY STUDIO",name:"Printed cotton co-ord set",category:"Women",price:1799,old:2499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",description:"An easy-to-style cotton co-ord set made for laid-back days and dressed-up plans. Pair it with your favourite sneakers or sandals for an effortless look.",sizes:["XS","S","M","L","XL"]},
 {id:2,brand:"URBAN THEORY",name:"Relaxed fit everyday shirt",category:"Men",price:1299,old:1899,tag:"NEW",image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85",description:"A versatile relaxed-fit shirt with an easy silhouette. Wear it buttoned up or layered over a basic tee.",sizes:["S","M","L","XL","XXL"]},
 {id:3,brand:"LITTLE LOOM",name:"Play-all-day casual set",category:"Kids",price:899,old:1199,tag:"JUST IN",image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",description:"A comfy everyday set designed for little adventures, playtime and family outings.",sizes:["2-3Y","3-4Y","4-5Y","5-6Y","6-7Y"]},
 {id:4,brand:"FORM & FABLE",name:"Minimal everyday shoulder bag",category:"Accessories",price:1499,old:1999,tag:"TRENDING",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A clean, versatile shoulder bag that brings a polished finish to everyday outfits. Spacious enough for your daily essentials.",sizes:["ONE SIZE"]},
 {id:5,brand:"SUNDAY STUDIO",name:"Easy breezy summer dress",category:"Women",price:2199,old:2999,tag:"NEW",image:"https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85",description:"A breezy summer-ready dress with a flattering shape. Style it with flats for daytime or accessories for an evening look.",sizes:["XS","S","M","L","XL"]},
 {id:6,brand:"NORTH NINE",name:"Classic textured polo tee",category:"Men",price:999,old:1499,tag:"DEAL",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",description:"A classic polo-inspired tee with a comfortable fit. An easy wardrobe staple for casual days.",sizes:["S","M","L","XL","XXL"]},
 {id:7,brand:"LITTLE LOOM",name:"Colour-pop kidswear set",category:"Kids",price:749,old:999,tag:"POPULAR",image:"https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=900&q=85",description:"Bright, playful everyday clothing for little ones. Made for comfort through busy days and big adventures.",sizes:["2-3Y","3-4Y","4-5Y","5-6Y","6-7Y"]},
 {id:8,brand:"FORM & FABLE",name:"Everyday classic sunglasses",category:"Accessories",price:1199,old:1599,tag:"EDIT PICK",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",description:"A timeless finishing touch for sunny days and everyday styling. Lightweight and easy to pair with your wardrobe.",sizes:["ONE SIZE"]}
];
const money=n=>"₹"+n.toLocaleString("en-IN");
const id=Number(new URLSearchParams(location.search).get("id"));
const product=products.find(p=>p.id===id);
let selectedSize=product?.sizes[0],quantity=1;
const root=document.querySelector("#productDetails");
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function render(){
 if(!product){root.innerHTML='<div class="detail-not-found"><h2>Product not found</h2><p class="muted">This product may no longer be available.</p><a class="primary-btn" href="index.html#products">BACK TO SHOP</a></div>';return;}
 document.title=product.name+" | S2Fashions";
 document.querySelector("#crumbName").textContent=product.name;
 const discount=Math.round((1-product.price/product.old)*100);
 root.innerHTML=`<section class="detail-layout">
  <div class="detail-gallery">
   <img src="${product.image}" alt="${product.name}">
   <img src="${product.image}" alt="${product.name} detail view">
   <img src="${product.image}" alt="${product.name} styling view">
  </div>
  <div class="detail-info">
   <p class="eyebrow">${product.brand} · ${product.category.toUpperCase()}</p>
   <h1>${product.name}</h1>
   <div class="detail-rating">★★★★☆ &nbsp; 4.2 / 5 &nbsp; <span class="muted">(Demo rating)</span></div>
   <div class="detail-price"><strong>${money(product.price)}</strong><del>${money(product.old)}</del><span>${discount}% OFF</span></div>
   <p class="tax-note">Inclusive of all taxes</p>
   <p class="detail-description">${product.description}</p>
   <span class="detail-label">SELECT SIZE</span>
   <div class="size-options">${product.sizes.map(size=>`<button class="size-option ${size===selectedSize?"active":""}" data-size="${size}">${size}</button>`).join("")}</div>
   <span class="detail-label">QUANTITY</span>
   <div class="detail-quantity"><button id="minusQty" aria-label="Decrease quantity">−</button><span id="quantity">${quantity}</span><button id="plusQty" aria-label="Increase quantity">+</button></div>
   <div class="detail-actions"><button class="primary-btn" id="addDetail">ADD TO BAG · ${money(product.price*quantity)}</button><button class="detail-wishlist" id="detailWish" aria-label="Add to wishlist">♡</button></div>
   <div class="detail-features"><div><b>↗ Free delivery</b> on orders over ₹999</div><div><b>↺ Easy returns</b> within 7 days</div><div><b>◇ Secure shopping</b> demo storefront</div></div>
  </div>
 </section>`;
 root.querySelectorAll("[data-size]").forEach(btn=>btn.addEventListener("click",()=>{selectedSize=btn.dataset.size;root.querySelectorAll("[data-size]").forEach(x=>x.classList.toggle("active",x===btn));}));
 document.querySelector("#minusQty").onclick=()=>{quantity=Math.max(1,quantity-1);updateQty();};
 document.querySelector("#plusQty").onclick=()=>{quantity=Math.min(10,quantity+1);updateQty();};
 document.querySelector("#addDetail").onclick=addToBag;
 document.querySelector("#detailWish").onclick=toggleWishlist;
}
function updateQty(){document.querySelector("#quantity").textContent=quantity;document.querySelector("#addDetail").textContent=`ADD TO BAG · ${money(product.price*quantity)}`;}
function addToBag(){
 let cart=JSON.parse(localStorage.getItem("shoporaCart")||"[]");
 const cartId=product.id;
 const item=cart.find(x=>x.id===cartId);
 if(item)item.qty+=quantity;
 else cart.push({...product,qty:quantity,size:selectedSize});
 localStorage.setItem("shoporaCart",JSON.stringify(cart));
 toast("Added to your bag ✨");
}
function toggleWishlist(){
 let wishlist=JSON.parse(localStorage.getItem("shoporaWishlist")||"[]");
 wishlist=wishlist.includes(product.id)?wishlist.filter(x=>x!==product.id):[...wishlist,product.id];
 localStorage.setItem("shoporaWishlist",JSON.stringify(wishlist));
 const btn=document.querySelector("#detailWish");btn.textContent=wishlist.includes(product.id)?"♥":"♡";
 toast(wishlist.includes(product.id)?"Saved to wishlist":"Removed from wishlist");
}
render();
