const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// “Base de datos” en memoria
let libros = [
  { id: 1, titulo: "El Quijote", autor: "Cervantes" },
  { id: 2, titulo: "1984", autor: "George Orwell" }
];

// HOME
app.get("/", (req, res) => {
  res.render("index", { libros });
});

// FORM NUEVO
app.get("/nuevo", (req, res) => {
  res.render("nuevo");
});

// CREAR
app.post("/libros", (req, res) => {
  const { titulo, autor } = req.body;

  libros.push({
    id: Date.now(),
    titulo,
    autor
  });

  res.redirect("/");
});

// DETALLE
app.get("/libros/:id", (req, res) => {
  const libro = libros.find(l => l.id == req.params.id);
  res.render("detalle", { libro });
});

// FORM EDITAR
app.get("/editar/:id", (req, res) => {
  const libro = libros.find(l => l.id == req.params.id);
  res.render("editar", { libro });
});

// ACTUALIZAR
app.post("/actualizar/:id", (req, res) => {
  const { titulo, autor } = req.body;

  libros = libros.map(l => {
    if (l.id == req.params.id) {
      return { id: l.id, titulo, autor };
    }
    return l;
  });

  res.redirect("/");
});

// ELIMINAR
app.get("/eliminar/:id", (req, res) => {
  libros = libros.filter(l => l.id != req.params.id);
  res.redirect("/");
});

// START
app.listen(PORT, "0.0.0.0", () => {
  console.log("Servidor en puerto " + PORT);
});