import {join} from 'path';

const __dirname = join(import.meta.dirname, "../../../");

const formatearPrecio = (valor) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(
    Number(valor),
  );

export{
    __dirname,
    join,
    formatearPrecio
}
