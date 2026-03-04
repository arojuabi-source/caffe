const drinks = [
  { name: "Kopi Hitam", price: 12000 },
  { name: "Cappuccino", price: 18000 },
  { name: "Latte", price: 20000 },
  { name: "Es Teh Manis", price: 8000 },
  { name: "Matcha Latte", price: 22000 },
  { name: "Cokelat Panas", price: 17000 },
  { name: "Kopi Susu Gula Aren", price: 23000 }
];

const drinkList = document.getElementById("drink-list");

// Menampilkan daftar minuman
drinks.forEach(drink => {
  const item = document.createElement("div");
  item.classList.add("drink-item");
  item.innerHTML = `
    <span>${drink.name}</span>
    <span class="price">Rp ${drink.price.toLocaleString()}</span>
    <button class="pesan-btn" onclick="pesan('${drink.name}', ${drink.price})">Pesan</button>
  `;
  drinkList.appendChild(item);
});

// Simpan pesanan ke localStorage
function pesan(nama, harga) {
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  const waktu = new Date().toLocaleString();

  orders.push({ name: nama, price: harga, time: waktu });
  localStorage.setItem('orders', JSON.stringify(orders));

  alert(`☕ Pesanan "${nama}" berhasil dikirim ke admin!`);
  
  // Tambahkan baris ini agar langsung ke halaman admin:
  window.location.href = "admin.html";
}
// Scroll ke bagian menu
function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}
