const db = require("../db");

// GET ALL
exports.getAllCategories = (req, res) => {
  db.query(
    "SELECT * FROM categories ORDER BY id DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

// CREATE
exports.createCategory = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name required" });
  }

  db.query(
    "INSERT INTO categories (name) VALUES (?)",
    [name],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        message: "Category created",
        id: result.insertId
      });
    }
  );
};

// UPDATE
exports.updateCategory = (req, res) => {
  const { name } = req.body;

  db.query(
    "UPDATE categories SET name=? WHERE id=?",
    [name, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Updated" });
    }
  );
};

// DELETE
exports.deleteCategory = (req, res) => {
  db.query(
    "DELETE FROM categories WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Deleted" });
    }
  );
};

// GET BY ID
exports.getCategoryById = (req, res) => {
  db.query(
    "SELECT * FROM categories WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({ message: "Not found" });
      }

      res.json(result[0]);
    }
  );
};