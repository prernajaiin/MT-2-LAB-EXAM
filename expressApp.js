import express from "express";

const app = express();
const PORT = 5000;

const dishes = [
  { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
  { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 12 },
  { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 },
];

const fields = ["name", "cuisine", "category", "price", "quantityAvailable"];
const isPositiveNumber = (value) => typeof value === "number" && value > 0;
const findIndexById = (id) => dishes.findIndex((dish) => dish.id === Number(id));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to the Campus Canteen</h1>");
});

app.get("/timings", (req, res) => {
  res.status(200).send("<h1>Campus Canteen</h1><p>Serving hours: 8:00 AM to 6:00 PM</p>");
});

// Q2: JSON responses
app.get("/dishes", (req, res) => {
  const { category } = req.query;
  const result = category ? dishes.filter((dish) => dish.category === category) : dishes;
  res.status(200).json(result);
});

app.get("/dishes/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }
  res.status(200).json(dishes[index]);
});

// Q3: Add, update and delete
app.post("/dishes", (req, res) => {
  const body = req.body ?? {};
  const missing = ["id", ...fields].filter((field) => body[field] === undefined || body[field] === "");

  if (missing.length > 0) {
    return res.status(400).json({ message: `Missing fields: ${missing.join(", ")}` });
  }
  if (!isPositiveNumber(body.price)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }
  if (findIndexById(body.id) !== -1) {
    return res.status(409).json({ message: "Dish id already exists" });
  }

  const { id, name, cuisine, category, price, quantityAvailable } = body;
  const dish = { id: Number(id), name, cuisine, category, price, quantityAvailable };
  dishes.push(dish);
  res.status(201).json({ message: "Dish added successfully", dish });
});

app.put("/dishes/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const body = req.body ?? {};
  if (body.price !== undefined && !isPositiveNumber(body.price)) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }

  // Only listed fields are copied, so the id never changes
  fields.forEach((field) => {
    if (body[field] !== undefined) dishes[index][field] = body[field];
  });
  res.status(200).json({ message: "Dish updated successfully", dish: dishes[index] });
});

app.delete("/dishes/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }
  const [dish] = dishes.splice(index, 1);
  res.status(200).json({ message: "Dish deleted successfully", dish });
});

// Q4: Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4: Error-handling middleware
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
