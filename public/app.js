const products = [
 {id:1,brand:"SUNDAY STUDIO",name:"Printed cotton co-ord set",category:"Women",price:1799,old:2499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85"},
 {id:2,brand:"URBAN THEORY",name:"Relaxed fit everyday shirt",category:"Men",price:1299,old:1899,tag:"NEW",image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=85"},
 {id:3,brand:"LITTLE LOOM",name:"Play-all-day casual set",category:"Kids",price:899,old:1199,tag:"JUST IN",image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=85"},
 {id:4,brand:"FORM & FABLE",name:"Minimal everyday shoulder bag",category:"Accessories",price:1499,old:1999,tag:"TRENDING",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"},
 {id:5,brand:"SUNDAY STUDIO",name:"Easy breezy summer dress",category:"Women",price:2199,old:2999,tag:"NEW",image:"https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85"},
 {id:6,brand:"NORTH NINE",name:"Classic textured polo tee",category:"Men",price:999,old:1499,tag:"DEAL",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"},
 {id:7,brand:"LITTLE LOOM",name:"Colour-pop kidswear set",category:"Kids",price:749,old:999,tag:"POPULAR",image:"https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=700&q=85"},
 {id:8,brand:"FORM & FABLE",name:"Everyday classic sunglasses",category:"Accessories",price:1199,old:1599,tag:"EDIT PICK",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"}
];
let activeCategory="All", cart=JSON.parse(localStorage.getItem("shoporaCart")||"[]"), wishlist=JSON.parse(localStorage.getItem("shoporaWishlist")||"[]");
const $=s=>document.querySelector(s), money=n=>"₹"+n.toLocaleString("en-IN");
function save(){localStorage.setItem("shoporaCart",JSON.stringify(cart));localStorage.setItem("shoporaWishlist",JSON.stringify(wishlist));}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100);}
function filteredProducts(){let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.brand} ${p.category}`).toLowerCase().includes($("#searchInput").value.toLowerCase()));const price=$("#priceFilter").value;list=list.filter(p=>price==="all"||(price==="under1000"&&p.price<1000)||(price==="1000to2000"&&p.price>=1000&&p.price<=2000)||(price==="over2000"&&p.price>2000));const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);return list;}
function renderProducts(){const list=filteredProducts();$("#resultCount").textContent=`${list.length} ${list.length===1?"style":"styles"}`;$("#emptyState").hidden=!!list.length;$("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><a class="product-detail-link" href="product.html?id=${p.id}" aria-label="View ${p.name}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><span class="product-tag">${p.tag}</span><button class="heart-btn ${wishlist.includes(p.id)?"liked":""}" data-wish="${p.id}" aria-label="Add to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><div class="product-brand">${p.brand}</div><a class="product-name product-name-link" href="product.html?id=${p.id}">${p.name}</a><div class="price-line"><b>${money(p.price)}</b><span class="old-price">${money(p.old)}</span><span class="discount">${Math.round((1-p.price/p.old)*100)}% OFF</span></div><button class="add-btn" data-add="${p.id}">ADD TO BAG +</button></div></article>`).join("");}
function setCategory(cat){activeCategory=cat;document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("selected",b.classList.contains("filter-chip")&&b.dataset.category===cat));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.category===cat));renderProducts();$("#products").scrollIntoView({behavior:"smooth",block:"start"});}
function updateBag(){const count=cart.reduce((s,x)=>s+x.qty,0);$("#bagCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#cartSubtotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));$("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><img src="${x.image}" alt=""><div><h4>${x.name}</h4><p>${x.brand}</p><b>${money(x.price)}</b><div class="qty-controls"><button data-qty="${x.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-delta="1">+</button></div><button class="remove-btn" data-remove="${x.id}">REMOVE</button></div></div>`).join(""):'<div class="empty-cart">Your bag is waiting for something lovely.</div>';save();}
function updateWishlist(){$("#wishlistItems").innerHTML=wishlist.length?wishlist.map(id=>{const p=products.find(x=>x.id===id);return `<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${p.brand}</p><b>${money(p.price)}</b><button class="remove-btn" data-wish="${p.id}">REMOVE FROM WISHLIST</button></div></div>`}).join(""):'<div class="empty-cart">No saved styles yet. Tap a heart to save a favourite.</div>';save();}
function addToCart(id){const p=products.find(x=>x.id===id),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});updateBag();toast("Added to your bag ✨");}
function openDrawer(id){$("#overlay").classList.add("show");$(id).classList.add("open");}
function closeAll(){$("#overlay").classList.remove("show");document.querySelectorAll(".drawer").forEach(d=>d.classList.remove("open"));$("#checkoutModal").classList.remove("show");}
document.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add)addToCart(+add.dataset.add);const wish=e.target.closest("[data-wish]");if(wish){const id=+wish.dataset.wish;wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];renderProducts();updateWishlist();}const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(x=>x.id===+qty.dataset.qty);item.qty+=+qty.dataset.delta;if(item.qty<1)cart=cart.filter(x=>x.id!==item.id);updateBag();}const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==+remove.dataset.remove);updateBag();}const cat=e.target.closest("[data-category]");if(cat)setCategory(cat.dataset.category);if(e.target.closest("[data-close]"))closeAll();});
$("#searchInput").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);$("#priceFilter").addEventListener("change",renderProducts);
$("#cartOpen").onclick=()=>openDrawer("#cartDrawer");$("#wishlistOpen").onclick=()=>{updateWishlist();openDrawer("#wishlistDrawer")};$("#overlay").onclick=closeAll;
$("#shopNow").onclick=()=>$("#products").scrollIntoView({behavior:"smooth"});$("#menuToggle").onclick=()=>$(".main-nav").classList.toggle("show");
$("#checkoutBtn").onclick=()=>{if(!cart.length){toast("Your bag is empty");return;}closeAll();$("#checkoutModal").classList.add("show");};
$("#checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")closeAll()});
$("#checkoutForm").onsubmit=e=>{e.preventDefault();cart=[];updateBag();closeAll();e.target.reset();toast("Order placed! Thanks for shopping with S2Fashions.");};
$("#newsletterForm").onsubmit=e=>{e.preventDefault();e.target.reset();toast("You're on the list. Welcome to S2Fashions!");};
renderProducts();updateBag();

// Excel/CSV import with product-photo preview. XLSX embedded images are
// extracted from the workbook drawing files; CSV/XLS can use an Image URL column.
let importedWorkbook=null, importedFileBuffer=null, embeddedPhotosBySheet={}, importedJsonData={}, selectedImportRows={};
const excelInput=document.querySelector("#excelFile");
if(excelInput){
  excelInput.addEventListener("change",async e=>{
    const file=e.target.files[0]; if(!file)return;
    const status=document.querySelector("#excelStatus"), results=document.querySelector("#excelResults");
    status.classList.remove("error"); status.textContent="Reading your file and looking for product photos…"; results.hidden=true;
    try{
      if(!window.XLSX)throw new Error("The spreadsheet reader could not load. Check your internet connection and try again.");
      importedFileBuffer=await file.arrayBuffer();
      importedWorkbook=XLSX.read(importedFileBuffer,{type:"array",cellDates:true});
      selectedImportRows={}; importedJsonData={};
      if(!importedWorkbook.SheetNames.length)throw new Error("No worksheets were found in this file.");
      embeddedPhotosBySheet={};
      if(file.name.toLowerCase().endsWith(".xlsx") && window.JSZip){
        try{embeddedPhotosBySheet=await extractWorkbookPhotos(importedFileBuffer,importedWorkbook);}catch(photoErr){console.warn("Embedded photo extraction:",photoErr);}
      }
      document.querySelector("#excelFileName").textContent=file.name;
      const select=document.querySelector("#sheetSelect");
      select.replaceChildren(...importedWorkbook.SheetNames.map(name=>{const opt=document.createElement("option");opt.value=name;opt.textContent=name;return opt;}));
      select.onchange=renderExcelSheet;
      buildImportedJson(); renderExcelSheet(); results.hidden=false;
      const photoCount=Object.entries(embeddedPhotosBySheet).reduce((n,[key,photos])=>n+(key==="__cellImages"?Object.keys(photos).length:Object.keys(photos).length),0);
      status.textContent=`File ready: ${file.name}${photoCount?` · ${photoCount} embedded photo(s) found`:" · Use an Image URL column for photos if the file has no embedded pictures."}`;
    }catch(err){status.textContent=err.message||"Could not read this file.";status.classList.add("error");}
  });
}
function normalizeZipPath(path){
  const parts=[];
  for(const part of path.replace(/\\/g,"/").split("/")){
    if(!part||part===".")continue;
    if(part==="..")parts.pop();else parts.push(part);
  }
  return parts.join("/");
}
function xmlByLocalName(node,name){
  return [...(node?.getElementsByTagNameNS?.("*",name)||[])];
}
function resolveZipTarget(baseFile,target){
  if(!target)return "";
  if(target.startsWith("/"))return normalizeZipPath(target);
  return normalizeZipPath(baseFile.substring(0,baseFile.lastIndexOf("/")+1)+target);
}
async function extractWorkbookPhotos(buffer,workbook){
  const zip=await JSZip.loadAsync(buffer), parser=new DOMParser(), result={};
  const readXml=async path=>{
    const f=zip.file(path); if(!f)return null;
    const doc=parser.parseFromString(await f.async("text"),"application/xml");
    if(doc.getElementsByTagName("parsererror").length)throw new Error(`Invalid workbook XML: ${path}`);
    return doc;
  };
  const relMap=doc=>Object.fromEntries(xmlByLocalName(doc,"Relationship").map(r=>[r.getAttribute("Id"),r.getAttribute("Target")]));
  const wb=await readXml("xl/workbook.xml"), wbRel=await readXml("xl/_rels/workbook.xml.rels");
  if(!wb||!wbRel)return result;
  const relTargets=relMap(wbRel);

  // WPS/Kingsoft and some Excel workbooks store in-cell pictures in
  // xl/cellimages.xml and reference them from cells with =DISPIMG("ID_...",1).
  // Resolve those IDs to image data URLs before processing worksheet drawings.
  const cellImages=await readXml("xl/cellimages.xml");
  const cellImageRels=await readXml("xl/_rels/cellimages.xml.rels");
  if(cellImages&&cellImageRels){
    const imageTargets=relMap(cellImageRels);
    for(const pic of xmlByLocalName(cellImages,"pic")){
      const props=xmlByLocalName(pic,"cNvPr")[0];
      const imageId=props?.getAttribute("name")||props?.getAttribute("descr")||"";
      const blip=xmlByLocalName(pic,"blip")[0];
      const embed=blip?.getAttribute("r:embed")||blip?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","embed");
      const mediaPath=resolveZipTarget("xl/cellimages.xml",imageTargets[embed]);
      const mediaFile=mediaPath&&zip.file(mediaPath);
      if(!imageId||!mediaFile)continue;
      const ext=(mediaPath.split(".").pop()||"png").toLowerCase();
      const mime=({jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",gif:"image/gif",webp:"image/webp",bmp:"image/bmp"})[ext]||"image/png";
      result.__cellImages=result.__cellImages||{};
      result.__cellImages[imageId]=`data:${mime};base64,${await mediaFile.async("base64")}`;
    }
  }
  for(const sheetNode of xmlByLocalName(wb,"sheet")){
    const sheetName=sheetNode.getAttribute("name");
    const rid=sheetNode.getAttribute("r:id")||sheetNode.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id");
    const sheetPath=resolveZipTarget("xl/workbook.xml",relTargets[rid]);
    if(!sheetPath)continue;
    const sheetRelPath=sheetPath.substring(0,sheetPath.lastIndexOf("/")+1)+"_rels/"+sheetPath.split("/").pop()+".rels";
    const sheetRel=await readXml(sheetRelPath); if(!sheetRel)continue;
    const drawingRel=xmlByLocalName(sheetRel,"Relationship").find(r=>(r.getAttribute("Type")||"").endsWith("/drawing"));
    if(!drawingRel)continue;
    const drawingPath=resolveZipTarget(sheetPath,drawingRel.getAttribute("Target"));
    const drawing=await readXml(drawingPath); if(!drawing)continue;
    const drawingRelPath=drawingPath.substring(0,drawingPath.lastIndexOf("/")+1)+"_rels/"+drawingPath.split("/").pop()+".rels";
    const drawingRels=await readXml(drawingRelPath); if(!drawingRels)continue;
    const media={};
    for(const r of xmlByLocalName(drawingRels,"Relationship"))media[r.getAttribute("Id")]=resolveZipTarget(drawingPath,r.getAttribute("Target"));
    const photos={};
    const anchors=[...xmlByLocalName(drawing,"twoCellAnchor"),...xmlByLocalName(drawing,"oneCellAnchor"),...xmlByLocalName(drawing,"absoluteAnchor")];
    for(const anchor of anchors){
      const from=xmlByLocalName(anchor,"from")[0], blip=xmlByLocalName(anchor,"blip")[0];
      if(!from||!blip)continue;
      const rowNode=xmlByLocalName(from,"row")[0];
      const row=Number(rowNode?.textContent||0)+1;
      const embed=blip.getAttribute("r:embed")||blip.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","embed");
      const mediaPath=media[embed], mediaFile=mediaPath&&zip.file(mediaPath); if(!mediaFile)continue;
      const ext=(mediaPath.split(".").pop()||"png").toLowerCase();
      const mime=({jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",gif:"image/gif",webp:"image/webp",bmp:"image/bmp"})[ext]||"image/png";
      photos[row]=`data:${mime};base64,${await mediaFile.async("base64")}`;
    }
    if(Object.keys(photos).length)result[sheetName]=photos;
  }
  return result;
}
function buildImportedJson(){
  if(!importedWorkbook)return;
  const translations={"商品编号":"Product ID","商品编码":"Product Code","货号":"SKU","款号":"Style Number","商品名称":"Product Name","产品名称":"Product Name","名称":"Name","标题":"Title","品牌":"Brand","分类":"Category","类别":"Category","性别":"Gender","颜色":"Color","尺码":"Size","尺寸":"Size","价格":"Price","售价":"Selling Price","原价":"Original Price","市场价":"MRP","库存":"Stock","库存数量":"Stock Quantity","数量":"Quantity","描述":"Description","商品描述":"Product Description","图片":"Image","商品图片":"Product Image","产品图片":"Product Image","主图":"Main Image","图片链接":"Image URL","图片地址":"Image URL","备注":"Notes","状态":"Status"};
  importedJsonData={};
  for(const sheetName of importedWorkbook.SheetNames){
    const sheet=importedWorkbook.Sheets[sheetName], rows=XLSX.utils.sheet_to_json(sheet,{header:1,defval:"",raw:false});
    if(!rows.length)continue;
    const headers=(rows[0]||[]).map(h=>translations[String(h??'').trim()]||String(h??'').trim());
    const embedded=embeddedPhotosBySheet[sheetName]||{}, cellMap=embeddedPhotosBySheet.__cellImages||{};
    importedJsonData[sheetName]=rows.slice(1).map((row,index)=>{
      const item={}; headers.forEach((h,i)=>{if(h)item[h]=row[i]??'';});
      let photo=embedded[index+2]||'';
      for(let col=0;col<headers.length;col++){
        const cell=sheet[XLSX.utils.encode_cell({r:index+1,c:col})], formula=String(cell?.f||cell?.v||''), match=formula.match(/DISPIMG\s*\(\s*["']([^"']+)["']/i);
        if(match&&cellMap[match[1]]){photo=cellMap[match[1]];break;}
      }
      const imageCol=headers.findIndex(h=>/(image|photo|picture)/i.test(h));
      if(!photo&&imageCol>=0)photo=String(row[imageCol]||'').trim();
      item['Product Photo']=photo||'';
      item.__rowNumber=index+2;
      return item;
    });
    selectedImportRows[sheetName]=new Set(importedJsonData[sheetName].map(x=>x.__rowNumber));
  }
  const current=document.querySelector('#sheetSelect')?.value||importedWorkbook.SheetNames[0];
  const preview=document.querySelector('#excelJsonPreview');
  if(preview)preview.textContent=JSON.stringify({worksheet:current,products:importedJsonData[current]||[]},null,2).slice(0,12000);
}
const jsonBtn=document.querySelector('#downloadJsonBtn');
if(jsonBtn)jsonBtn.addEventListener('click',()=>{
  const sheetName=document.querySelector('#sheetSelect').value, rows=importedJsonData[sheetName]||[];
  const selected=rows.filter(r=>selectedImportRows[sheetName]?.has(r.__rowNumber)).map(({__rowNumber,...rest})=>rest);
  const blob=new Blob([JSON.stringify({worksheet:sheetName,products:selected},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${sheetName}-products.json`;document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
});
function updateJsonPreview(){const name=document.querySelector("#sheetSelect")?.value,preview=document.querySelector("#excelJsonPreview");if(!preview||!name)return;const products=(importedJsonData[name]||[]).filter(r=>selectedImportRows[name]?.has(r.__rowNumber)).map(({__rowNumber,...rest})=>rest);preview.textContent=JSON.stringify({worksheet:name,selectedProducts:products.length,products},null,2).slice(0,12000);}
function renderExcelSheet(){
  if(!importedWorkbook)return;
  const name=document.querySelector("#sheetSelect").value, sheet=importedWorkbook.Sheets[name];
  const rows=XLSX.utils.sheet_to_json(sheet,{header:1,defval:"",raw:false});
  const limited=rows.slice(0,501).map(row=>row.slice(0,30));
  const maxCols=Math.max(0,...limited.map(row=>row.length));
  const table=document.querySelector("#excelTable"); table.replaceChildren();
  if(!limited.length||!maxCols){const p=document.createElement("p");p.textContent="This worksheet is empty.";table.append(p);document.querySelector("#excelMeta").textContent=" · 0 rows";return;}
  const rawHeaders=limited[0].map(v=>String(v??""));
  const headerEnglish={
    "商品编号":"Product ID","商品编码":"Product Code","货号":"SKU","款号":"Style Number",
    "商品名称":"Product Name","产品名称":"Product Name","名称":"Name","标题":"Title",
    "品牌":"Brand","分类":"Category","类别":"Category","性别":"Gender",
    "颜色":"Color","尺码":"Size","尺寸":"Size","价格":"Price","售价":"Selling Price",
    "原价":"Original Price","市场价":"MRP","库存":"Stock","库存数量":"Stock Quantity",
    "数量":"Quantity","描述":"Description","商品描述":"Product Description",
    "图片":"Image","商品图片":"Product Image","产品图片":"Product Image","主图":"Main Image",
    "图片链接":"Image URL","图片地址":"Image URL","备注":"Notes","状态":"Status"
  };
  const headers=rawHeaders.map(h=>headerEnglish[h.trim()]||h);
  const photoCol=headers.findIndex(h=>/(^|\b)(image|images|photo|photos|picture|product image|image url|photo url|image_url|picture url)(\b|$)/i.test(h.trim()));
  const embedded=embeddedPhotosBySheet[name]||{};
  const cellImageMap=embeddedPhotosBySheet.__cellImages||{};
  const hasCellImageFormulas=limited.slice(1).some((row,index)=>row.some((_,col)=>{
    const cell=sheet[XLSX.utils.encode_cell({r:index+1,c:col})];
    return /DISPIMG\s*\(/i.test(String(cell?.f||cell?.v||""));
  }));
  const hasPhotos=photoCol>=0||Object.keys(embedded).length>0||hasCellImageFormulas;
  const thead=document.createElement("thead"),headRow=document.createElement("tr");
  const selectHead=document.createElement("th");selectHead.textContent="Select";headRow.append(selectHead);
  for(let i=0;i<maxCols;i++){const th=document.createElement("th");th.textContent=headers[i]||`Column ${i+1}`;headRow.append(th);} 
  if(hasPhotos){const th=document.createElement("th");th.textContent="Product photo";headRow.append(th);} thead.append(headRow);table.append(thead);
  const tbody=document.createElement("tbody");
  limited.slice(1).forEach((row,index)=>{
    const tr=document.createElement("tr");
    const selectTd=document.createElement("td"), check=document.createElement("input");check.type="checkbox";check.checked=selectedImportRows[name]?.has(index+2)??true;check.setAttribute("aria-label",`Select product row ${index+2}`);check.addEventListener("change",()=>{selectedImportRows[name]=selectedImportRows[name]||new Set();if(check.checked)selectedImportRows[name].add(index+2);else selectedImportRows[name].delete(index+2);updateJsonPreview();});selectTd.append(check);tr.append(selectTd);
    for(let i=0;i<maxCols;i++){const td=document.createElement("td");td.textContent=String(row[i]??"");td.title=td.textContent;tr.append(td);}
    if(hasPhotos){const td=document.createElement("td"), img=document.createElement("img");
      const cellUrl=photoCol>=0?String(row[photoCol]||"").trim():"";
      const worksheetRow=index+2;
      const embeddedUrl=embedded[worksheetRow];
      const formulaCells=sheet;
      let dispimgUrl="";
      for(let col=0;col<maxCols;col++){
        const address=XLSX.utils.encode_cell({r:index+1,c:col});
        const cell=formulaCells[address];
        const formula=String(cell?.f||cell?.v||"");
        const match=formula.match(/DISPIMG\s*\(\s*["']([^"']+)["']/i);
        if(match&&cellImageMap[match[1]]){dispimgUrl=cellImageMap[match[1]];break;}
      }
      const directUrl=/^https?:\/\//i.test(cellUrl)?cellUrl:"";
      if(dispimgUrl||embeddedUrl||directUrl){img.src=dispimgUrl||embeddedUrl||directUrl;img.alt="Product photo";img.className="excel-photo";td.append(img);}else{td.textContent="No photo";td.className="excel-no-photo";}
      tr.append(td);
    }
    tbody.append(tr);
  });table.append(tbody);
  const totalRows=Math.max(0,rows.length-1), photoCount=Object.keys(embedded).length, urlPhotoCount=photoCol>=0?limited.slice(1).filter(r=>/^https?:\/\//i.test(String(r[photoCol]||"").trim())).length:0;
  updateJsonPreview();
  document.querySelector("#excelMeta").textContent=` · ${totalRows} data rows · ${maxCols} columns${hasPhotos?` · ${photoCount} embedded photos${urlPhotoCount?` + ${urlPhotoCount} image links` : ""}` : " · no photo column detected"}${totalRows>500||maxCols>30?" · preview limited":""}`;
}


// Export a converted .xlsx workbook with translated headers and extracted images.
const exportExcelBtn=document.querySelector('#exportExcelBtn');
if(exportExcelBtn){
  exportExcelBtn.addEventListener('click', async ()=>{
    const status=document.querySelector('#excelStatus');
    if(!importedWorkbook){status.textContent='Please upload an Excel workbook first.';return;}
    if(!window.ExcelJS){status.textContent='Excel export library did not load. Check your internet connection and retry.';status.classList.add('error');return;}
    exportExcelBtn.disabled=true; exportExcelBtn.textContent='PREPARING WORKBOOK…';
    try{
      const translations={
        '商品编号':'Product ID','商品编码':'Product Code','货号':'SKU','款号':'Style Number',
        '商品名称':'Product Name','产品名称':'Product Name','名称':'Name','标题':'Title',
        '品牌':'Brand','分类':'Category','类别':'Category','性别':'Gender','颜色':'Color',
        '尺码':'Size','尺寸':'Size','价格':'Price','售价':'Selling Price','原价':'Original Price',
        '市场价':'MRP','库存':'Stock','库存数量':'Stock Quantity','数量':'Quantity',
        '描述':'Description','商品描述':'Product Description','图片':'Image','商品图片':'Product Image',
        '产品图片':'Product Image','主图':'Main Image','图片链接':'Image URL','图片地址':'Image URL',
        '备注':'Notes','状态':'Status'
      };
      const out=new ExcelJS.Workbook(); out.creator='S2Fashions'; out.created=new Date();
      const selectedSheet=document.querySelector("#sheetSelect").value;
      for(const sheetName of importedWorkbook.SheetNames){
        if(sheetName!==selectedSheet)continue;
        const source=importedWorkbook.Sheets[sheetName];
        const rows=XLSX.utils.sheet_to_json(source,{header:1,defval:'',raw:false});
        if(!rows.length)continue;
        const safeName=sheetName.slice(0,31)||'Products';
        const ws=out.addWorksheet(safeName);
        const sourceHeaders=(rows[0]||[]).map(v=>String(v??''));
        const headers=sourceHeaders.map(h=>translations[h.trim()]||h);
        const imageHeaderIndex=headers.findIndex(h=>/(image|photo|picture)/i.test(h));
        const outputHeaders=[...headers];
        if(imageHeaderIndex<0)outputHeaders.push('Product Photo');
        ws.addRow(outputHeaders);
        ws.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'}};
        ws.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF25213A'}};
        ws.views=[{state:'frozen',ySplit:1}];
        const embedded=embeddedPhotosBySheet[sheetName]||{};
        const cellImageMap=embeddedPhotosBySheet.__cellImages||{};
        for(let ri=1;ri<rows.length;ri++){
          if(!(selectedImportRows[sheetName]?.has(ri+1)))continue;
          const sourceRow=rows[ri]||[];
          const values=sourceRow.map(v=>v==null?'':String(v));
          const excelRow=ws.addRow(values);
          const worksheetRow=ri+1;
          let photo=embedded[worksheetRow]||'';
          let formula='';
          for(let ci=0;ci<sourceHeaders.length;ci++){
            const cell=source[XLSX.utils.encode_cell({r:ri,c:ci})];
            const f=String(cell?.f||cell?.v||'');
            const m=f.match(/DISPIMG\s*\(\s*["']([^"']+)["']/i);
            if(m){formula=m[1];if(cellImageMap[formula])photo=cellImageMap[formula];break;}
          }
          if(!photo && imageHeaderIndex>=0){const candidate=String(sourceRow[imageHeaderIndex]||'').trim();if(/^data:image\//i.test(candidate))photo=candidate;}
          const photoCol=outputHeaders.length;
          if(imageHeaderIndex<0)excelRow.getCell(photoCol).value=photo?'Embedded image':'Image unavailable';
          if(photo && /^data:image\/(png|jpeg|jpg|gif|webp);base64,/i.test(photo)){
            const mime=photo.slice(5,photo.indexOf(';')).toLowerCase();
            const extension=mime.includes('jpeg')||mime.includes('jpg')?'jpeg':mime.includes('gif')?'gif':mime.includes('webp')?'webp':'png';
            const imageId=out.addImage({base64:photo,extension});
            const col=imageHeaderIndex>=0?imageHeaderIndex:outputHeaders.length-1;
            ws.addImage(imageId,{tl:{col,row:ri},br:{col:col+1,row:ri+1},editAs:'oneCell'});
            excelRow.height=76;
          } else if(photo && imageHeaderIndex>=0){
            // Keep an image URL in the workbook when it cannot be embedded due to browser CORS.
            excelRow.getCell(imageHeaderIndex+1).value=photo;
          }
        }
        ws.columns=outputHeaders.map((h,i)=>({width:/photo|image/i.test(h)?18:Math.max(14,Math.min(32,String(h).length+5))}));
        ws.autoFilter={from:{row:1,column:1},to:{row:Math.max(1,rows.length),column:outputHeaders.length}};
      }
      if(!out.worksheets.length)throw new Error('No worksheet data was available to export.');
      const buffer=await out.xlsx.writeBuffer();
      const blob=new Blob([buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
      const url=URL.createObjectURL(blob), a=document.createElement('a');
      const original=(document.querySelector('#excelFileName').textContent||'products').replace(/\.[^.]+$/,'');
      a.href=url;a.download=`${original}-English-with-Photos.xlsx`;document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
      status.classList.remove('error');status.textContent='Selected products exported to Excel with translated headers and available embedded photos.';
    }catch(err){console.error(err);status.textContent=`Could not export workbook: ${err.message||err}`;status.classList.add('error');}
    finally{exportExcelBtn.disabled=false;exportExcelBtn.textContent='DOWNLOAD SELECTED AS EXCEL ↓';}
  });
}
