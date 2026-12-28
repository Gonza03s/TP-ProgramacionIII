const productContainer = document.getElementById("contenedor-producto");
const formulario = document.getElementById("form-delete");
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
      let data = await response.json();

      if (!response.ok) {
        return mostrarMensaje("error", data.message);
      }

      let arrProductos = data.payload;
      renderizarProducto(arrProductos);
    } catch (error) {
      console.log("error envio user a la bd: ", error);
    }
  });
};

const renderizarProducto = (arrProductos) => {
  
  if (!arrProductos || arrProductos.length === 0) {
    productContainer.innerHTML = `
      <div class="empty-state empty-delete">
        <p>No se encontró ningún producto con ese ID.</p>
      </div>
    `;
    return;
  }

  let html = "";

  arrProductos.forEach((prod) => {
    html += `
      <article class="card-producto card-delete">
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
          <button type="button" class="btn-eliminar btn-enviar">Eliminar</button>
        </div>
      </article>
    `;
  });

  productContainer.innerHTML = html;

  const btnEliminar = document.querySelector(".btn-eliminar");
  if (!btnEliminar) return;

  btnEliminar.addEventListener("click", () => {

    confirmarModal("Eliminar Producto","Desea eliminar este producto?",()=> eliminarProducto(arrProductos[0].id))

    // const confirmacion = confirm("¿Querés eliminar este producto?");
    // if (!confirmacion) {
    //   alert("Operación cancelada");
    // } else {
    //   eliminarProducto(arrProductos[0].id);
    // }

  });
  
};

const eliminarProducto = async (id) => {
  try {
    let response = await fetch(`${urlBase}/api/products/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      return mostrarMensaje("error", data.message);
    }

    let data = await response.json();

    mostrarMensaje("exito", data.message);
  } catch (error) {
    console.log("Error eliminacion producto: ", error);
  }
};

function mostrarMensaje(estado, mensaje) {
  if (!productContainer) return;

  const estadoNormalizado = estado === "exito" ? "exito" : "error";
  productContainer.innerHTML = `<p class="mensaje ${estadoNormalizado} centrado">${mensaje}</p>`;
}


obtenerDatosForm();