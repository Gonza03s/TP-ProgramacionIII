import usersmodel from "../models/usersmodel.js";
import bcrypt from "bcrypt";

export const vistaLogin = (req, res) => {
  res.render("login", {
    title: "Login",
    about: "Iniciar sesión",
    isLoginPage: true,
  });
};

export const loginUserAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render("login", {
        title: "login admin",
        about: "iniciar sesion",
        isLoginPage: true,
        error: "Todos los campos son obligatorios",
      });
    }

    const [rows] = await usersmodel.selectAdmUser(email);

    if (rows.length === 0) {
      return res.render("login", {
        title: "login admin",
        about: "iniciar sesion",
        isLoginPage: true,
        error: "no existe usuario admin",
      });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (match) {
      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
      };

      return res.redirect("/dashboard/principal");
    } else {
      return res.render("login", {
        title: "login admin",
        about: "Iniciar sesión",
        isLoginPage: true,
        error: "contraseña incorrecta",
      });
    }
  } catch (error) {
    console.log("Error en el login: ", error);

    res.status(500).json({
      message: "Error interno del servidor al hacer login",
    });
  }
};

export const logoutUserAdmin = (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.log("error al destruir la sesion", error);
      return res.status(500).json({
        message: "Error la destruir la sesion",
      });
    }

    res.redirect("/login"); //eliminacion exitosa redirige a login
  });
};
