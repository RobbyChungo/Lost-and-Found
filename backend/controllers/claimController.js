const pool = require("../models/db");

const createClaim = async (req, res) => {

  try {

const {

  item_id,

  full_name,

  claimer_description,

  email,

  phone

} = req.body;

    const proof_image = req.file
      ? req.file.filename
      : null;

    const newClaim = await pool.query(

      `
      INSERT INTO claims
      (
            item_id,
            full_name,
            claimer_description,
            proof_image,
            email,
            phone
      )

      VALUES ($1, $2, $3, $4, $5, $6)

      RETURNING *
      `,
      [
  item_id,
  full_name,
  claimer_description,
  proof_image,
  email,
  phone
        ]
    );

    res.status(201).json(newClaim.rows[0]);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};


const getClaimsByItem = async (req, res) => {

  try {

    const { itemId } = req.params;

    const claims = await pool.query(

      `
      SELECT * FROM claims
      WHERE item_id = $1
      ORDER BY created_at DESC
      `,
      [itemId]
    );

    res.status(200).json(claims.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  createClaim,
  getClaimsByItem,
};
