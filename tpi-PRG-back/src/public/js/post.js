const formularioCrearUsuario = document.getElementById("createUserForm");
const formularioCrearProducto = document.getElementById("form-post");
const productContainer = document.getElementById("contenedor-producto");

const urlBase =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:25565"
    : "https://tp-programacioniii.onrender.com";

const CATEGORIAS_VALIDAS = ["medications", "sports supplements"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function esImagenValida(valor) {
  if (!valor || typeof valor !== "string") return false;
  const limpia = valor.trim();
  if (!limpia) return false;

  // Acepta rutas locales (/img/...) o URLs http/https
  if (limpia.startsWith("/")) return true;

  try {
    const url = new URL(limpia);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validarFormulario(data) {
  const errores = [];

  if (!data.name || data.name.trim().length < 2) {
    errores.push("El nombre debe tener al menos dos caracteres.");
  }

  if (Number.isNaN(data.price) || data.price <= 0) {
    errores.push("El precio debe ser mayor a 0.");
  }

  if (!esImagenValida(data.image)) {
    errores.push("La imagen debe ser una URL válida (http/https) o una ruta local.");
  }

  if (!data.category || !CATEGORIAS_VALIDAS.includes(data.category)) {
    errores.push("Debe seleccionar una categoría válida.");
  }

  return errores;
}

function validarFormularioUsuario(data) {
  const errores = [];

  if (!data.name || data.name.length < 2) {
    errores.push("El nombre debe tener al menos dos caracteres.");
  }

  if (!data.email || !EMAIL_REGEX.test(data.email)) {
    errores.push("Ingresá un correo electrónico válido.");
  }

  if (!data.password || data.password.length < 6) {
    errores.push("La contraseña debe tener al menos 6 caracteres.");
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

const obtenerDatosForm = () => {
  if (!formularioCrearProducto) return;

  formularioCrearProducto.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const formObjJs = Object.fromEntries(formData.entries());

    formObjJs.name = (formObjJs.name || "").trim();
    formObjJs.image = (formObjJs.image || "").trim();
    formObjJs.price = Number(formObjJs.price);

    const errores = validarFormulario(formObjJs);

    if (errores.length > 0) {
      console.error(errores);
      return mostrarListaErrores(errores);
    }

    const formJson = JSON.stringify(formObjJs);
    console.log("Datos enviados desde el cliente:", formJson);

    try {
      const respuesta = await fetch(`${urlBase}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: formJson,
      });

      const data = await respuesta.json();

      if (!respuesta.ok) {
        return mostrarMensaje("error", data.message || "No se pudo crear el producto.");
      }

      const mensajeCompleto = `${data.message} con id ${data.productId}`;
      mostrarMensaje("exito", mensajeCompleto);
      formularioCrearProducto.reset();
    } catch (error) {
      console.error(error);
      return mostrarMensaje("error", "Error al enviar los datos.");
    }
  });
};


const manejarEnvioUsuario = () => {
  if (!formularioCrearUsuario) return;

  formularioCrearUsuario.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const datosUsuario = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim().toLowerCase(),
      password: String(formData.get("password") || ""),
    };

    const errores = validarFormularioUsuario(datosUsuario);

    if (errores.length > 0) {
      console.error(errores);
      return mostrarListaErrores(errores);
    }

    event.target.submit();
  });
};

obtenerDatosForm();
manejarEnvioUsuario();