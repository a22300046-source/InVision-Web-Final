export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ estado: "error", mensaje: "Método no permitido" });
  }

  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ estado: "error", mensaje: "Faltan datos de inicio de sesión" });
  }

  if (password.length < 3) {
    return res.status(401).json({ estado: "error", mensaje: "Contraseña incorrecta" });
  }

  return res.status(200).json({
    estado: "ok",
    mensaje: "Inicio de sesión correcto",
    usuario: usuario,
    token_demo: "INVISION-" + Date.now()
  });
}
