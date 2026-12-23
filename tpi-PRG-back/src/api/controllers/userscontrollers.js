import bcrypt from "bcrypt";
import usersmodel from "../models/usersmodel.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const createUserAdmin = async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    if (!name || !email || !password) {
      return res.status(400).render("post", {
        title: "Crear",
        error: "Todos los campos son obligatorios para crear un admin.",
      });
    }

    if (name.length < 2) {
      return res.status(400).render("post", {
        title: "Crear",
        error: "El nombre debe tener al menos 2 caracteres.",
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).render("post", {
        title: "Crear",
        error: "Ingresá un correo electrónico válido.",
      });
    }

    if (password.length < 6) {
      return res.status(400).render("post", {
        title: "Crear",
        error: "La contraseña debe tener al menos 6 caracteres.",
      });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [rows] = await usersmodel.createUserAdmin(name, email, hashedPassword);
    console.log("Creación nuevo user respuesta BD:", rows);

    return res.status(201).render("post", {
      title: "Crear",
      exito: "Usuario creado exitosamente.",
    });
  } catch (error) {
    console.error("Error en el registro de usuarios admin:", error);

    if (error?.code === "ER_DUP_ENTRY" || error?.code === "23505") {
      return res.status(409).render("post", {
        title: "Crear",
        error: "Ya existe un usuario registrado con ese email.",
      });
    }

    return res.status(500).render("post", {
      title: "Crear",
      error: "Error interno del servidor al crear usuario admin.",
    });
  }
};