const formLogout = document.getElementById("logout-form");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalMensaje = document.getElementById("modal-mensaje");
const btnModalConfirmar = document.getElementById("modal-confirmar");
const btnModalCancelar = document.getElementById("modal-cancelar");
let timeoutModal;

//avisos 
const mostrarAviso = (titulo, mensaje, ms = 1300) => {
  modalTitulo.textContent = titulo;
  modalMensaje.textContent = mensaje;
  modal.hidden = false;

  btnModalConfirmar.hidden=true;
  btnModalCancelar.hidden=true;

  clearTimeout(timeoutModal); // si se dispara otro aviso antes de que cierre el anterior
  timeoutModal = setTimeout(() => modal.hidden = true, ms);
}

//para confirmaciones cancelar/aceptar
const confirmarModal = (titulo, mensaje, callback) => {
  
  clearTimeout(timeoutModal);

  modalTitulo.textContent = titulo;
  modalMensaje.textContent = mensaje;
  modal.hidden = false;

  btnModalConfirmar.hidden=false;
  btnModalCancelar.hidden=false;

  btnModalConfirmar.onclick = () => { modal.hidden = true; callback(); };
  btnModalCancelar.onclick = () => modal.hidden = true;
};

const formatearPrecio = (valor) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(
    Number(valor),
  );

const capturarFormLogout=()=>{
  if (!formLogout) return;
  
  formLogout.addEventListener("click", e =>{
      e.preventDefault();
      confirmarModal("Cerrar Sesion","Desea cerrar sesion?", ()=> formLogout.submit());
  })

}

const init=()=>{
    capturarFormLogout();
}

init();