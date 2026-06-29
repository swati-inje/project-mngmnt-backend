const db = require("../db");

//
// =======================
// CREATE REPORT
// =======================
//
exports.createReport = (req, res) => {
  const { title, description, type } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required",
    });
  }

  const sql = `
    INSERT INTO reports (title, description, type, status, createdAt)
    VALUES (?, ?, ?, 'pending', NOW())
  `;

  db.query(sql, [title, description, type || "general"], (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Report created successfully",
      id: result.insertId,
    });
  });
};

//
// =======================
// GET ALL REPORTS (Admin)
// =======================
//
exports.getAllReports = (req, res) => {
  let { page, limit, search, status, type } = req.query;

  page = parseInt(page) || 1;
  limit = parseInt(limit) || 10;
  const offset = (page - 1) * limit;

  let sql = `
    SELECT *
    FROM reports
    WHERE 1=1
  `;

  let params = [];

  // Search
  if (search) {
    sql += ` AND title LIKE ?`;
    params.push(`%${search}%`);
  }

  // Status filter
  if (status) {
    sql += ` AND status = ?`;
    params.push(status);
  }

  // Type filter
  if (type) {
    sql += ` AND type = ?`;
    params.push(type);
  }

  // Sort latest first
  sql += ` ORDER BY createdAt DESC`;

  // Pagination
  sql += ` LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json(err);

    // count query (same filters)
    let countSql = `
      SELECT COUNT(*) as total
      FROM reports
      WHERE 1=1
    `;

    let countParams = [];

    if (search) {
      countSql += ` AND title LIKE ?`;
      countParams.push(`%${search}%`);
    }

    if (status) {
      countSql += ` AND status = ?`;
      countParams.push(status);
    }

    if (type) {
      countSql += ` AND type = ?`;
      countParams.push(type);
    }

    db.query(countSql, countParams, (err2, countResult) => {
      if (err2) return res.status(500).json(err2);

      res.json({
        data: result,
        total: countResult[0].total,
        page,
        limit,
      });
    });
  });
};

//
// =======================
// GET MY REPORTS (User)
// =======================
//
exports.getMyReports = (req, res) => {
  const userId = req.user?.id; // JWT middleware assumed

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const sql = `
    SELECT *
    FROM reports
    WHERE userId = ?
    ORDER BY createdAt DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      data: result,
    });
  });
};

//
// =======================
// GET SINGLE REPORT
// =======================
//
exports.getReportById = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT *
    FROM reports
    WHERE id = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    res.json({
      data: result[0],
    });
  });
};

//
// =======================
// UPDATE REPORT STATUS (Admin)
// =======================
//
exports.updateReportStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedStatus = ["pending", "in-progress", "resolved"];

  if (!allowedStatus.includes(status)) {
    return res.status(400).json({
      message: "Invalid status",
    });
  }

  const sql = `
    UPDATE reports
    SET status = ?
    WHERE id = ?
  `;

  db.query(sql, [status, id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Report status updated successfully",
    });
  });
};

//
// =======================
// DELETE REPORT
// =======================
//
exports.deleteReport = (req, res) => {
  const { id } = req.params;

  const sql = `
    DELETE FROM reports
    WHERE id = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "Report deleted successfully",
    });
  });
};