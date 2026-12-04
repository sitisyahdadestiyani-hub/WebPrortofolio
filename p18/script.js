const tombol = document.getElementById("tombol");

function kabur() {
  const maxX = window.innerWidth - tombol.offsetWidth;
  const maxY = window.innerHeight - tombol.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  tombol.style.position = "absolute";
  tombol.style.left = x + "px";
  tombol.style.top = y + "px";
}

// kabur saat kursor menyentuh tombol
tombol.addEventListener("mouseover", kabur);

// untuk layar sentuh (HP)
tombol.addEventListener("touchstart", function (event) {
  event.preventDefault();
  kabur();
});