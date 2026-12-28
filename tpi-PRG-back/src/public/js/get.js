const productContainer = document.getElementById("contenedor-producto");
const formulario = document.getElementById("form-get");

const urlBase = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:25565' 
  : 'https://tp-programacioniii.onrender.com'; 


const obtenerDatosForm = async () => {
  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = Number(event.target.ProdId.value.trim());

    if (!id || id <= 0) {
      return mostrarMensaje("error", "Ingresa un id valido");
    }

    try {
      let response = await fetch(`${urlBase}/api/products/${id}`);
      let data  = await response.json();

      if(!response.ok){
        return mostrarMensaje("error",data.message);
      }

      renderizarProducto(data.payload);
    } catch (error) {
      console.log("error al traer los datos: ", error);
    }
  });
};

const renderizarProducto = (array) => {
  
  if (!array || array.length === 0) {
    productContainer.innerHTML = `
      <div class="empty-state empty-get">
        <p>No se encontró ningún producto con ese ID.</p>
      </div>
    `;
    return;
  }

  let html = "";

  array.forEach((prod) => {
    html += `
      <article class="card-producto card-get">
        <div class="card-img-wrap">
          <img
            class="img-product"
            src="${prod.image}"
            alt="${prod.name}"
            referrerpolicy="no-referrer"
          >
        </div>

        <div class="card-text">
          <h4 class="card-title">${prod.name}</h4>
          <div class="card-meta">
            <span class="card-id">ID #${prod.id}</span>
            <span class="card-price">${formatearPrecio(prod.price)}</span>
          </div>
        </div>
      </article>
    `;
  });

  productContainer.innerHTML = html;
};

function mostrarMensaje(estado, mensaje) {
  if (!productContainer) return;

  const estadoNormalizado = estado === "exito" ? "exito" : "error";
  productContainer.innerHTML = `<p class="mensaje ${estadoNormalizado} centrado">${mensaje}</p>`;
}

obtenerDatosForm();
