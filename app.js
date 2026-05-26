const express = require("express");
const cors = require("cors");
let carList = require("./data/data.json");

let sequence = carList.length + 1;

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "views");

/** ==================================================
 * RENDER API
================================================== */

app.get("/", (req, res) => {
  req.app.render("list", { carList }, (err, html) => {
    if (err) {
      console.log(`ERROR: ${err}, HTML: ${html}`);
      return;
    }
    res.send(html);
  });
});

app.get("/addItem", (req, res) => {
  req.app.render("addItem", (err, html) => {
    if (err) {
      console.log(`ERROR: ${err}, HTML: ${html}`);
      return;
    }
    res.send(html);
  });
});

app.get("/detail/:_id", (req, res) => {
  const carId = Number(req.params._id);
  const car = carList.find((car) => car._id === carId);

  req.app.render("detail", { car }, (err, html) => {
    if (err) {
      console.log(`ERROR: ${err}, HTML: ${html}`);
      return;
    }
    res.send(html);
  });
});

app.get("/updateItem/:_id", (req, res) => {
  const targetId = Number(req.params._id);
  const car = carList.find((car) => car._id === targetId);

  req.app.render("updateItem", { car }, (err, html) => {
    if (err) {
      console.log(`ERROR: ${err}, HTML: ${html}`);
      return;
    }
    res.send(html);
  });
});

/** ==================================================
 * REST API
================================================== */

app.post("/api/addItem", (req, res) => {
  const car = req.body;
  carList.push({ _id: sequence, ...car });
  sequence++;
  res.redirect("/");
});

app.delete("/api/deleteItem/:_id", (req, res) => {
  const target = Number(req.params._id);
  carList = carList.filter((car) => car._id !== target);
  res.sendStatus(201);
});

app.put("/api/updateItem", (req, res) => {
  let updatedCar = req.body;
  console.log(updatedCar);
  const unitOfMoney = updatedCar.price.slice(-2);
  updatedCar = {
    ...updatedCar,
    price:
      unitOfMoney === "만원" ? updatedCar.price : updatedCar.price + "만원",
  };
  carList = carList.map((car) =>
    car._id === updatedCar._id ? updatedCar : car,
  );
  res.status(200).json(updatedCar);
});

// server start
app.listen(PORT, () => {
  console.log(`SERVER LISTENING: http://localhost:${PORT}`);
});
