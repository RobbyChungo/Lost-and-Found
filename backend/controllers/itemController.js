const pool = require("../models/db");


// CREATE ITEM
const createItem = async (req, res) => {

  try {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      title,
      description,
      category,
      location,
    } = req.body;

    const user_id = req.user.id;

    const image_url = req.file
      ? req.file.filename
      : null;

    const newItem = await pool.query(
      `
      INSERT INTO items
      (
        title,
        description,
        category,
        location,
        image_url,
        user_id
      )

      VALUES ($1, $2, $3, $4, $5, $6)

      RETURNING *
      `,
      [
        title,
        description,
        category,
        location,
        image_url,
        user_id,
      ]
    );

    res.status(201).json({
      message: "Item created successfully",
      item: newItem.rows[0],
    });

  } catch (error) {

    console.log("CREATE ITEM ERROR:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// GET ALL ITEMS
const getItems = async (req, res) => {

  try {

    const items = await pool.query(

      `
      SELECT

        items.*,

        users.name AS user_name,

        COUNT(claims.id)::INTEGER
        AS claim_count

      FROM items

      JOIN users
      ON items.user_id = users.id

      LEFT JOIN claims
      ON items.id = claims.item_id

      GROUP BY
        items.id,
        users.name

      ORDER BY items.created_at DESC
      `
    );

    res.json(items.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// DELETE ITEM
const deleteItem = async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      "DELETE FROM items WHERE id = $1",
      [id]
    );

    res.status(200).json({
      message: "Item deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};


module.exports = {
  createItem,
  getItems,
  deleteItem,
};