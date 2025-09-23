let carrito = [];

function addToCart(nombre, precio) {
  const index = carrito.findIndex(item => item.nombre === nombre);
  if (index !== -1) {
    carrito[index].cantidad += 1;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }
  renderCarrito();
  updateCartCount();
}

function removeFromCart(nombre) {
  carrito = carrito.filter(item => item.nombre !== nombre);
  renderCarrito();
  updateCartCount();
}

function vaciarCarrito() {
  carrito = [];
  renderCarrito();
  updateCartCount();
}

function renderCarrito() {
  const itemsList = document.getElementById('carrito-items');
  const totalDiv = document.getElementById('carrito-total');
  itemsList.innerHTML = '';
  let total = 0;
  carrito.forEach(item => {
    total += item.precio * item.cantidad;
    const li = document.createElement('li');
    li.innerHTML = `${item.nombre} x${item.cantidad} <span>$${item.precio * item.cantidad}</span> <button class="remove-btn" onclick="removeFromCart('${item.nombre}')">Eliminar</button>`;
    itemsList.appendChild(li);
  });
  totalDiv.textContent = `Total: $${total.toLocaleString()}`;
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = carrito.reduce((acc, item) => acc + item.cantidad, 0);
}

function toggleCart() {
  const modal = document.getElementById('cart-modal');
  modal.classList.toggle('active');
  renderCarrito();
}

document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 4000); // Cambia cada 4 segundos
});