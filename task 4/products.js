/* products.js */

/* Sample product data — you can replace or expand */
const PRODUCTS = [
  { id:1, name:"Laptop Pro 14", price: 72000, category:"electronics", rating:4.6 },
  { id:2, name:"Smartphone X", price: 25999, category:"electronics", rating:4.2 },
  { id:3, name:"Men's T-Shirt", price: 799, category:"clothes", rating:4.0 },
  { id:4, name:"Women Jeans", price: 1299, category:"clothes", rating:4.3 },
  { id:5, name:"Air Fryer", price: 4999, category:"home", rating:4.1 },
  { id:6, name:"Desk Lamp", price: 899, category:"home", rating:3.9 }
];

function renderProducts(list){
  const container = document.getElementById('productContainer');
  if(!container) return;
  container.innerHTML = '';
  if(list.length === 0) {
    container.innerHTML = '<div class="card">No products found.</div>';
    return;
  }
  list.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <h4>${escapeHtml(p.name)}</h4>
      <div style="height:120px;display:flex;align-items:center;justify-content:center;color:#94a3b8">Image</div>
      <div class="product-meta">
        <span>₹${numberWithCommas(p.price)}</span>
        <span>⭐ ${p.rating}</span>
      </div>
      <div style="margin-top:8px;color:#475569">${p.category}</div>`;
    container.appendChild(div);
  });
}

/* filter & sort logic */
function applyFilters(){
  const category = document.getElementById('categoryFilter').value;
  const sort = document.getElementById('sortSelect').value;
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();

  let filtered = PRODUCTS.filter(p => {
    if(category !== 'all' && p.category !== category) return false;
    if(query && !p.name.toLowerCase().includes(query)) return false;
    return true;
  });

  if(sort === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
  if(sort === 'price-desc') filtered.sort((a,b)=>b.price-a.price);
  if(sort === 'rating-desc') filtered.sort((a,b)=>b.rating-b.rating ? b.rating - a.rating : a.price - b.price);

  renderProducts(filtered);
}

/* helpers */
function numberWithCommas(x){ return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function escapeHtml(s){ return s.replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]); }

document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
});
