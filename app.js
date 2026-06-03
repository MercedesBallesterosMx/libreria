const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// "Base de datos"
let libros = [
  { id: 1, titulo: "El Quijote", autor: "Cervantes" },
  { id: 2, titulo: "1984", autor: "Orwell" }
];

// HOME
app.get("/", (req, res) => {
  res.render("index", { libros });
});

// NUEVO
app.get("/nuevo", (req, res) => {
  res.render("nuevo");
});

// CREAR
app.post("/libros", (req, res) => {
  libros.push({
    id: Date.now(),
    titulo: req.body.titulo,
    autor: req.body.autor
  });
  res.redirect("/");
});

// DETALLE
app.get("/libros/:id", (req, res) => {
  const libro = libros.find(l => l.id == req.params.id);
  res.render("detalle", { libro });
});

// EDITAR FORM
app.get("/editar/:id", (req, res) => {
  const libro = libros.find(l => l.id == req.params.id);
  res.render("editar", { libro });
});

// ACTUALIZAR
app.post("/actualizar/:id", (req, res) => {
  libros = libros.map(l =>
    l.id == req.params.id
      ? { id: l.id, titulo: req.body.titulo, autor: req.body.autor }
      : l
  );
  res.redirect("/");
});

// ELIMINAR
app.get("/eliminar/:id", (req, res) => {
  libros = libros.filter(l => l.id != req.params.id);
  res.redirect("/");
});

// SERVER
app.listen(PORT, "0.0.0.0", () => {
  console.log("Servidor en puerto " + PORT);
});