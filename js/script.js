document.addEventListener('DOMContentLoaded', () => {
  // Modal galería
  document.querySelectorAll('.grid-galeria img').forEach(img => {
    img.addEventListener('click', () => {
      const modal = document.createElement('div');
      modal.className = 'modal';
      modal.innerHTML = `
        <span class="cerrar">&times;</span>
        <img src="${img.src}" alt="${img.alt}">
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', e => {
        if (e.target.classList.contains('cerrar') || e.target === modal) modal.remove();
      });
    });
  });

  // Carga dinámica de noticias
  fetch('data/noticias.json')
    .then(res => res.json())
    .then(data => {
      const cont = document.getElementById('contenedor-noticias');
      if (!cont) return;
      cont.innerHTML = data.noticias.map(n => `
        <article class="noticia">
          ${n.imagen ? `<img src="imagen/${n.imagen}" alt="${n.titulo || ''}" width="400" height="250" loading="lazy">` : ''}
          <h3>${n.titulo || ''}</h3>
          <time>${n.fecha || ''}</time>
          <p>${n.contenido || ''}</p>
        </article>
      `).join('');
    })
    .catch(err => console.error('Error cargando noticias:', err));

  // Formulario presupuesto
  const form = document.getElementById("form-presupuesto");
  const producto = document.getElementById("producto");
  const cantidad = document.getElementById("cantidad");
  const resultado = document.getElementById("resultado");

  if (form && producto && cantidad && resultado) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (validarFormulario()) {
        const datos = {
          nombre: document.getElementById("nombre").value,
          apellidos: document.getElementById("apellidos").value,
          telefono: document.getElementById("telefono").value,
          correo: document.getElementById("correo").value,
          producto: producto.options[producto.selectedIndex].text,
          total: resultado.innerText
        };
        console.log("Presupuesto enviado:", datos);
        alert("Formulario enviado correctamente ✅");
        form.reset();
        calcularPresupuesto();
      }
    });

    producto.addEventListener("change", calcularPresupuesto);
    cantidad.addEventListener("input", calcularPresupuesto);
    calcularPresupuesto();
  }

  function validarFormulario() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const productoVal = producto.value;
    let errores = [];

    if (nombre === "") errores.push("El campo 'Nombre' es obligatorio.");
    if (apellidos === "") errores.push("El campo 'Apellidos' es obligatorio.");
    if (!/^\d{9}$/.test(telefono)) errores.push("El campo 'Teléfono' debe tener 9 dígitos.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) errores.push("El campo 'Correo electrónico' no es válido.");
    if (productoVal === "") errores.push("Debe seleccionar un producto.");

    if (errores.length > 0) {
      alert("Errores en el formulario:\n" + errores.join("\n"));
      return false;
    }
    return true;
  }

  function calcularPresupuesto() {
    const precioUnitario = parseFloat(producto.value) || 0;
    const qty = parseInt(cantidad.value) || 1;
    const total = precioUnitario * qty;
    resultado.innerText = total.toFixed(2) + " €";
  }
});
