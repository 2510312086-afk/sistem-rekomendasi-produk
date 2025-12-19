const express = require("express");
const path = require("path");
const { sequelize } = require("./models");
const routes = require("./routes"); // ⬅️ ini penting

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use("/", routes);

sequelize.sync({ alter: true }).then(() => console.log("✅ Database ready"));
app.listen(3000, () =>
  console.log("🚀 Server running at http://localhost:3000")
);
