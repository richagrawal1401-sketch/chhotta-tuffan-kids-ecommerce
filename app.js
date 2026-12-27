/* Chhota Toofan storefront. Configure config.js before connecting Supabase. */
const demoProducts = [
 {id:"demo-girl-1",name:"Girls Summer Outfit Set",description:"Cotton top with pink suspender shorts. Demo listing.",price_paise:89900,category:"kids",subcategory:"girls",image_url:"https://s9.badu.bg/photos/1002761/800x800_668fe2301859e.jpg",emoji:"👗"},
 {id:"demo-boy-1",name:"Boys Casual Jacket Set",description:"Casual hooded jacket, printed tee and denim look. Demo listing.",price_paise:109900,category:"kids",subcategory:"boys",image_url:"https://juniorkids.ca/cdn/shop/products/WhatsAppImage2023-02-28at12.15.12.jpg?v=1753126853",emoji:"🧥"},
 {id:"demo-bottle-1",name:"Kids Colourful Water Bottles",description:"Bright reusable bottles with easy-carry handles. Demo listing.",price_paise:49900,category:"essentials",subcategory:"bottles",image_url:"https://cheeki.au/cdn/shop/articles/Cheeki_Kids_Range_Hero.jpg?v=1662010714",emoji:"🍼"},
 {id:"demo-bottle-2",name:"Dinosaur Kids Water Bottle",description:"Dinosaur-themed bottle for little adventurers. Demo listing.",price_paise:54900,category:"essentials",subcategory:"bottles",image_url:"https://www.zak.com/cdn/shop/files/001-000-038_Lifestyle_3_.1740504626163.jpg?v=1749745921&width=2000",emoji:"🚰"},
 {id:"demo-blocks-1",name:"Rainbow Building Blocks Set",description:"Bright chunky blocks for creative building play. Demo listing.",price_paise:79900,category:"toys",subcategory:"blocks",image_url:"https://images.ctchealth.ca/Mega_Bloks_First_Builders_Big_Building_Bag___80_Colorful_Blocks_for_Toddlers__Perfect_Gift_for_Ages_1__65541083271_5.webp",emoji:"🧱"},
 {id:"demo-puzzle-1",name:"Underwater Picture Puzzle",description:"Colourful 20-piece ocean-themed puzzle. Demo listing.",price_paise:39900,category:"toys",subcategory:"puzzles",image_url:"https://eeboo.com/cdn/shop/products/PZDS20_689196520822_5.jpg?v=1703180794&width=1946",emoji:"🧩"},
 {id:"demo-game-1",name:"Kids Snakes & Ladders Game",description:"A fun board game for family playtime. Demo listing.",price_paise:59900,category:"toys",subcategory:"games",image_url:"https://www.orchardtoys.com/orchardtoys/i/pliz/120_my_first_snakes__ladders_packshot_web.jpg?_t=231125835",emoji:"🎲"},
 {id:"demo-activity-1",name:"Multi-Activity Learning Cube",description:"Shape sorter, bead maze and music activities in one toy. Demo listing.",price_paise:89900,category:"toys",subcategory:"activity",image_url:"https://www.popees.com/cdn/shop/collections/freepik_a-clean-category-product-_2858031128.png?v=1777036075",emoji:"🎨"},
 {id:"demo-soft-1",name:"Cuddly Teddy Soft Toy",description:"A soft plush teddy bear for cuddle time. Demo listing.",price_paise:49900,category:"toys",subcategory:"soft-toys",image_url:"https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAxL3Jhd3BpeGVsb2ZmaWNlMTVfcGhvdG9fb2ZfYV90ZWRkeWJlYXJfdG95c2luZ2xlX3BuZ19pc29sYXRlZF9vbl9kYjdiNDYwYS0yN2NlLTQzY2EtOWIxMC0wMzhhNTlhNTc5ZTVfMS5qcGc.jpg",emoji:"🧸"},
{id:"demo-diaper-1",name:"Baby Soft Diapers",description:"Soft absorbent baby diapers for everyday comfort. Demo listing.",price_paise:69900,category:"baby",subcategory:"diapers",image_url:"assets/diapers-flatlay.jpeg",emoji:"🧷"},
 {id:"demo-diaper-2",name:"Newborn Diaper Pants",description:"Gentle diaper pants designed for little babies. Demo listing.",price_paise:79900,category:"baby",subcategory:"newborn-diapers",image_url:"assets/diapers-flatlay.jpeg",emoji:"👶"},
 {id:"demo-wipes-1",name:"Baby Gentle Wet Wipes",description:"Everyday baby-care wipes. Demo listing; check ingredients before use.",price_paise:14900,category:"baby",subcategory:"wipes",image_url:"https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80",emoji:"🧻"},
 {id:"demo-rash-1",name:"Baby Diaper Rash Cream",description:"Baby-care cream sample listing. Check suitability and ingredients before use.",price_paise:22900,category:"baby",subcategory:"rash-cream",image_url:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",emoji:"🧴"},
 {id:"demo-kids-skin-1",name:"Kids Gentle Skincare Set",description:"Gentle-care product category sample. Review ingredients and age guidance before use.",price_paise:39900,category:"baby",subcategory:"kids-skincare",image_url:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=80",emoji:"🫧"},
 {id:"demo-mom-cloth-1",name:"Mom's Everyday Cotton Kurti",description:"Comfortable everyday cotton wear for moms. Demo listing.",price_paise:89900,category:"mama",subcategory:"mom-clothes",image_url:"https://images.unsplash.com/photo-1585487000160-6ebcf188d6f8?auto=format&fit=crop&w=900&q=80",emoji:"👚"},
 {id:"demo-maternity-1",name:"Maternity & Nursing Wear",description:"Comfort-first maternity and nursing clothing. Demo listing.",price_paise:119900,category:"mama",subcategory:"maternity-wear",image_url:"https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=80",emoji:"🤱"},
 {id:"demo-mom-skin-1",name:"Mom's Skincare Essentials",description:"Skincare category sample. Check ingredients and suitability for your needs.",price_paise:59900,category:"mama",subcategory:"mom-skincare",image_url:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=80",emoji:"🧴"},
 {id:"demo-personal-1",name:"Mom's Bath & Body Care",description:"Bath and personal-care category sample. Demo listing.",price_paise:49900,category:"mama",subcategory:"personal-care",image_url:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80",emoji:"🛁"}
];
const cfg=window.APP_CONFIG||{};
const hasConfig=!!(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_URL.includes("YOUR-"));
const supabaseClient=hasConfig&&window.supabase?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n/100);
const readCart=()=>JSON.parse(localStorage.getItem("ct_cart")||"[]");
const writeCart=cart=>{localStorage.setItem("ct_cart",JSON.stringify(cart));updateCartCount()};
function updateCartCount(){const el=document.getElementById("cartCount");if(el)el.textContent=readCart().reduce((s,x)=>s+x.quantity,0)}
function toast(message){const el=document.getElementById("toast");if(!el)return;el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}
async function getProducts(){
 if(supabaseClient){const {data,error}=await supabaseClient.from("products").select("id,name,description,price_paise,category,subcategory,image_url,active").eq("active",true).order("created_at",{ascending:false});if(!error&&data?.length)return data;}
 return demoProducts;
}
function renderProducts(products){
 const grid=document.getElementById("productGrid");if(!grid)return;
 if(!products.length){grid.innerHTML="<p>No products found. Please try another search.</p>";return;}
 grid.innerHTML=products.map(p=>`<article class="product-card"><div class="product-image">${p.image_url?`<img src="${escapeHtml(p.image_url)}" alt="${escapeHtml(p.name)}" loading="lazy">`:p.emoji||"🧸"}</div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description||"A lovely pick from Chhota Toofan.")}</p><div class="product-bottom"><strong>${money(p.price_paise)}</strong><button class="small-button" data-add="${p.id}">Add to bag</button></div></article>`).join("");
 grid.querySelectorAll(".product-image img").forEach(img=>img.addEventListener("error",()=>{img.style.display="none";img.parentElement.classList.add("image-fallback");img.parentElement.insertAdjacentHTML("beforeend","<span aria-hidden=\"true\">🧸</span>")},{once:true}));
 grid.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addProduct(products.find(p=>p.id===btn.dataset.add))));
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function addProduct(p){if(!p)return;const cart=readCart();const found=cart.find(x=>x.id===p.id);if(found)found.quantity++;else cart.push({id:p.id,name:p.name,price_paise:p.price_paise,quantity:1});writeCart(cart);toast("Added to your bag ♡")}
document.addEventListener("DOMContentLoaded",async()=>{
 updateCartCount();const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 document.getElementById("menuToggle")?.addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
 const products=await getProducts();const search=document.getElementById("searchInput"),filter=document.getElementById("categoryFilter");
 const apply=()=>renderProducts(products.filter(p=>(!filter?.value||(filter.value==="kids-all"?["kids","essentials","toys"].includes(p.category)||p.subcategory==="kids-skincare":p.category===filter.value||p.subcategory===filter.value))&&(!search?.value||p.name.toLowerCase().includes(search.value.toLowerCase()))));
 search?.addEventListener("input",apply);filter?.addEventListener("change",apply);
 document.querySelectorAll("[data-category]").forEach(a=>a.addEventListener("click",()=>{if(filter)filter.value=a.dataset.category;apply()}));
 apply();
});