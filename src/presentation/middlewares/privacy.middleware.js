import NoteMySQLRepository from "../../infrastructure/database/mysql/note.mysql.repository.js";

const noteMySQLRepository = new NoteMySQLRepository();

export const privacyMiddleware = async (req, res, next) => {
  try {
    const { id } = req.params;
    const note = await noteMySQLRepository.findById(id);

    if (!note) {
      return res.status(404).json({ message: "Nota no encontrada" });
    }

    if (note.isPrivate) {
      return res.status(403).json({
        message: "Acceso denegado. Esta nota es privada.",
      });
    }

    req.note = note;

    next();
  } catch (error) {
    res.status(500).json({ message: "Error en el servidor", error });
  }
};
