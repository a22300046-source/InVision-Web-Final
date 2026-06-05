export default function handler(req, res) {
  res.status(200).json({
    estado: "ok",
    framework: "Bootstrap",
    api: "Vercel Serverless Function",
    empresa: "InVision",
    servicios: [
      {
        id: 1,
        nombre: "Cámara inteligente",
        descripcion: "Servicio de asistencia visual mediante análisis de entorno y reconocimiento de objetos.",
        precio: "$1,500 MXN",
        icono: "bi bi-camera-video-fill"
      },
      {
        id: 2,
        nombre: "Audio guía",
        descripcion: "Respuestas por voz para comunicar al usuario lo que se detecta en su entorno.",
        precio: "$850 MXN",
        icono: "bi bi-volume-up-fill"
      },
      {
        id: 3,
        nombre: "Historial visual",
        descripcion: "Registro de detecciones anteriores para consultar información importante.",
        precio: "$600 MXN",
        icono: "bi bi-clock-history"
      },
      {
        id: 4,
        nombre: "Orientación digital",
        descripcion: "Apoyo con rutas, lugares y ubicación para mejorar la movilidad del usuario.",
        precio: "$1,200 MXN",
        icono: "bi bi-geo-alt-fill"
      }
    ]
  });
}
