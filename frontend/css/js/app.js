const API_BASE = 'http://YOUR_SERVER_DOMAIN/api'; // replace with your backend URL
const $p = $('#products').empty();
products.forEach(prod => {
const $card = $("<div class='card'></div>");
$card.append(`<img src='${prod.image||"https://via.placeholder.com/400x300"}' alt='${prod.name}'>`);
$card.append(`<h3 class='h1'>${prod.name}</h3>`);
$card.append(`<p class='text-muted'>${prod.description||''}</p>`);
$card.append(`<div class='flex'><div class='text-muted'>${prod.price}</div><button class='button primary add-cart' data-id='${prod.id}'>Add</button></div>`);
$p.append($card);
});



// Cart in localStorage (simple)
function getCart(){return JSON.parse(localStorage.getItem('cart')||'[]')}
function saveCart(c){localStorage.setItem('cart', JSON.stringify(c));renderCartCount();}


$(document).on('click', '.add-cart', function(){
const id = $(this).data('id');
const cart = getCart();
const item = cart.find(i=>i.id==id);
if(item) item.qty++;
else cart.push({id: id, qty:1});
saveCart(cart);
alert('Added to cart');
});


$(document).on('pagebeforeshow', '#cart', function(){
renderCartPage();
});


function renderCartCount(){
const count = getCart().reduce((s,i)=>s+i.qty,0);
$('#cart-count').text(count);
}


function renderCartPage(){
const cart = getCart();
if(cart.length===0){$('#cart-items').html('<p>Your cart is empty</p>');$('#cart-total').text('');return}
// fetch product details
const ids = cart.map(i=>i.id).join(',');
$.getJSON(API_BASE + '/products?ids=' + ids, function(products){
let total = 0; const $list = $('<div></div>');
cart.forEach(ci => {
const p = products.find(x=>x.id==ci.id);
if(!p) return;
total += p.price*ci.qty;
$list.append(`<div class='card'><div class='flex'><div style='flex:1'><strong>${p.name}</strong><div class='text-muted'>${p.price}</div></div><div class='text-right'><div>Qty: ${ci.qty}</div></div></div></div>`);
});
$('#cart-items').html($list);
$('#cart-total').html('<h3>Total: '+total.toFixed(2)+'</h3>');
})
}


// Checkout
$('#checkout-form').on('submit', function(e){
e.preventDefault();
const payload = {name: $('#name').val(), address: $('#address').val(), items: getCart()};
$.ajax({url: API_BASE + '/orders', method:'POST', contentType:'application/json', data: JSON.stringify(payload), success(){
localStorage.removeItem('cart');
$.mobile.navigate('#home');
alert('Order placed');
renderCartCount();
}, error(){alert('Failed to place order')}})
});