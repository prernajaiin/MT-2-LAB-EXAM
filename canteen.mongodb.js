// Setup (drop makes it safe to run again)
use("canteenDB");
db.dishes.drop();
db.dishes.insertMany([
  { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
  { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 0 },
  { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 },
  { id: 4, name: "Idli Sambar", cuisine: "South Indian", category: "Breakfast", price: 60, quantityAvailable: 10 },
  { id: 5, name: "Cold Coffee", cuisine: "Cafe", category: "Beverages", price: 70, quantityAvailable: 25 },
  { id: 6, name: "Chole Bhature", cuisine: "Indian", category: "Main Course", price: 110, quantityAvailable: 0 }
]);

// Q5: New menu item
db.dishes.insertOne({ id: 7, name: "Veg Sandwich", cuisine: "Western", category: "Snacks", price: 65, quantityAvailable: 30 });
db.dishes.find({ category: "Snacks" });

// Q6: Budget search
db.dishes.find(
  { price: { $gte: 70, $lte: 110 } },
  { _id: 0, name: 1, price: 1 }
);

// Q7: Available morning items
db.dishes.find({
  category: { $in: ["Breakfast", "Beverages"] },
  quantityAvailable: { $gt: 0 }
}).sort({ price: 1 });

// Q8: Price revision
db.dishes.updateMany({ category: "Snacks" }, { $inc: { price: 10 } });
db.dishes.updateOne({ id: 3 }, { $addToSet: { tags: "chef-special" } });

// Q9: End-of-day stock update
db.dishes.bulkWrite([
  { insertOne: { document: { id: 8, name: "Lemon Tea", cuisine: "Cafe", category: "Beverages", price: 30, quantityAvailable: 40 } } },
  { updateOne: { filter: { id: 5 }, update: { $inc: { quantityAvailable: -5 } } } },
  { updateOne: { filter: { id: 15 }, update: { $set: { price: 99 } }, upsert: true } },
  { deleteMany: { filter: { quantityAvailable: 0 } } }
], { ordered: true });

db.dishes.find();
