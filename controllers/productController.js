const db = require('../db');

//
// =======================
// GET ALL PRODUCTS
// (Pagination + Search + Sort)
// =======================
//

exports.getProducts = (req, res) => {

  let { page, limit, search, categoryId, sort } = req.query;

  page = parseInt(page) || 1;
  limit = parseInt(limit) || 10;
  const offset = (page - 1) * limit;

  let sql = `
    SELECT p.*, c.name AS categoryName
    FROM products p
    LEFT JOIN categories c ON p.categoryId = c.id
    WHERE 1=1
  `;

  let params = [];

  // Search
  if (search) {
    sql += ` AND p.name LIKE ?`;
    params.push(`%${search}%`);
  }

  // Category filter
  if (categoryId) {
    sql += ` AND p.categoryId = ?`;
    params.push(categoryId);
  }

  // Sorting
  if (sort === 'desc') {
    sql += ` ORDER BY p.price DESC`;
  } else {
    sql += ` ORDER BY p.price ASC`;
  }

  // Pagination
  sql += ` LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json(err);

    // total count for pagination
    db.query(
      `SELECT COUNT(*) as total FROM products`,
      (err2, countResult) => {

        if (err2) return res.status(500).json(err2);

        res.json({
          data: result,
          total: countResult[0].total,
          page,
          limit
        });

      }
    );
  });
};

//
// =======================
// ADD PRODUCT
// =======================
//

exports.addProduct = (req, res) => {
  console.log("BODY:", req.body); // DEBUG

  const { name, price, image, categoryId } = req.body;

  if (!name || !price || !categoryId) {
    return res.status(400).json({
      message: "Missing required fields"
    });
  }

  const sql = `
    INSERT INTO products (name, price, image, categoryId)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, price, image, categoryId], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({
        message: "Database error",
        error: err.message
      });
    }

    res.status(201).json({
      message: "Product created",
      id: result.insertId
    });
  });
};

//
// =======================
// UPDATE PRODUCT
// =======================
//

exports.updateProduct = (req, res) => {

  const { id } = req.params;
  const { name, price, image, categoryId } = req.body;

  const sql = `
    UPDATE products
    SET name=?, price=?, image=?, categoryId=?
    WHERE id=?
  `;

  db.query(sql, [name, price, image, categoryId, id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Product updated successfully"
    });
  });
};

//
// =======================
// DELETE PRODUCT
// =======================
//

exports.deleteProduct = (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM products WHERE id=?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Product deleted successfully"
      });
    }
  );
};