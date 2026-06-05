export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ estado: "error", mensaje: "Método no permitido" });
  }

  const { nombre, calificacion, comentario } = req.body;

  if (!nombre || !calificacion || !comentario) {
    return res.status(400).json({ estado: "error", mensaje: "Todos los campos son obligatorios" });
  }

  return res.status(201).json({
    estado: "ok",
    mensaje: "Encuesta registrada correctamente",
    baseDatos: "Simulación de BD sencilla en Vercel",
    registro: {
      id: Date.now(),
      nombre,
      calificacion,
      comentario,
      fecha: new Date().toISOString()
    }
  });
}
