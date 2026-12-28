const formulario = document.getElementById("form-put");
const productContainer = document.getElementById("contenedor-producto");
const urlBase = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:25565' 
  : 'https://tp-programacioniii.onrender.com'; 

function validarFormulario(data) {
  const errores = [];

  if (!data.name || data.name.trim().length < 2) {
    errores.push("El nombre debe tener al menos dos caracteres");
  }

  if (!data.price || data.price < 0) {
    errores.push("el precio debe ser mayor  a 0");
  }
  //validar imgs

  if (!data.category) {
    errores.push("debe seleccionar una categoria");
  }

  return errores;
}

function mostrarListaErrores(array) {
  if (!productContainer || !Array.isArray(array)) return;

  const htmlErrores = array
    .map((error) => `<p class="mensaje error centrado">${error}</p>`)
    .join("");

  productContainer.innerHTML = htmlErrores;
}

function mostrarMensaje(estado, mensaje) {
  if (!productContainer) return;

  const estadoNormalizado = estado === "exito" ? "exito" : "error";
  productContainer.innerHTML = `<p class="mensaje ${estadoNormalizado} centrado">${mensaje}</p>`;
}

const obtenerProducto = () => {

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

      let arrProducto = data.payload;
      renderizarProducto(arrProducto);
    } catch (error) {
      console.log("error al traer datos de la back: ", error);
    }
  });
};

const renderizarProducto = (arrProducto) => {
  if (!arrProducto || arrProducto.length === 0) {
    productContainer.innerHTML = `
      <div class="empty-state empty-put">
        <p>No se encontró ningún producto con ese ID.</p>
      </div>
    `;
    return;
  }

  let html = "";

  arrProducto.forEach((prod) => {
    html += `
      <article class="card-producto card-put">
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
          <button type="button" class="btn-modificar btn-enviar">Modificar</button>
        </div>
      </article>
    `;
  });

  productContainer.innerHTML = html;

  const btnModificar = document.querySelector(".btn-modificar");
  if (!btnModificar) return;

  btnModificar.addEventListener("click", () => {
    confirmarModal("Actualizar producto","¿Queres actualizar este producto?",()=>mostrarFormActualizacion(arrProducto[0]))
    // const confirmacion = confirm("¿Querés actualizar este producto?");
    // if (confirmacion) {
    //   mostrarFormActualizacion(arrProducto[0]);
    // }
  });
};

const mostrarFormActualizacion = async (producto) => {
  const esMed = producto.category === "medications";
  const esSupp = producto.category === "sports supplements";
  const estaActivo = String(producto.active) === "1" || producto.active === true;

  const html = `
    <form id="form-put-act" class="form-container form-put-act-card">
      <div class="form-card-header">
        <span class="form-kicker">ID #${producto.id}</span>
        <h3>Actualizar Producto</h3>
      </div>

      <input type="hidden" name="id" value="${producto.id}">

      <div class="field-group">
        <label for="categoryProd" class="form-label">Categoría</label>
        <select class="input-style" name="category" id="categoryProd" required>
          <option value="medications" ${esMed ? "selected" : ""}>Medicamento</option>
          <option value="sports supplements" ${esSupp ? "selected" : ""}>Suplemento deportivo</option>
        </select>
      </div>

      <div class="field-group">
        <label for="image-prod" class="form-label">Imagen (URL)</label>
        <input
          class="input-style"
          type="text"
          name="image"
          id="image-prod"
          value="${producto.image}"
          required
        >
      </div>

      <div class="field-group">
        <label for="name-prod" class="form-label">Nombre</label>
        <input
          class="input-style"
          type="text"
          name="name"
          id="name-prod"
          value="${producto.name}"
          required
        >
      </div>

      <div class="field-group">
        <label for="price-prod" class="form-label">Precio</label>
        <input
          class="input-style"
          type="number"
          name="price"
          id="price-prod"
          min="0"
          step="0.01"
          value="${producto.price}"
          required
        >
      </div>

      <div class="field-group">
        <label for="activeProd" class="form-label">Estado</label>
        <select class="input-style" name="active" id="activeProd" required>
          <option value="1" ${estaActivo ? "selected" : ""}>Activado</option>
          <option value="0" ${!estaActivo ? "selected" : ""}>Desactivado</option>
        </select>
      </div>

      <div class="submit-container">
        <button class="btn-enviar btn-put" type="submit">Modificar Producto</button>
      </div>
    </form>
  `;

  productContainer.innerHTML = html;

  const formPut = document.getElementById("form-put-act");
  if (!formPut) return;

  formPut.addEventListener("submit", async (event) => {
    actualizarProducto(event);
  });
};


const actualizarProducto = async (event) => {
  event.preventDefault();

  // el id esta en el input hidden formdata lo incluye
  const formData = new FormData(event.target);
  const formObj = Object.fromEntries(formData.entries());

  formObj.price = Number(formObj.price);
  formObj.name = formObj.name.trim();

  const errores = validarFormulario(formObj);

  if (errores.length > 0) {
    console.error(errores);
    return mostrarListaErrores(errores);
  }

  const dataJson = JSON.stringify(formObj);

  // {"id":"50","category":"sports supplements","image":"https://pedidosfarma.vtexassets.com/arquivos/ids/230758-219-219?v=639007481909730000&width=219&height=219&aspect=true","name":"sports","price":120}

  try {
    let response = await fetch(`${urlBase}/api/products`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: dataJson,
    });

    let dataBackend = await response.json();

    if (!response.ok) {
      return mostrarMensaje("error", dataBackend.message);
    }

    mostrarMensaje("exito", dataBackend.message);
    
  } catch (error) {
    console.log("error al mandar al back", error);
  }


};

obtenerProducto();

