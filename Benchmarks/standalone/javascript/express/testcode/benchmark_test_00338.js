// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function cancelTrainings(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const section = parseInt(String(data), 10);
  const knex = require("knex");
  const portionExtent = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await portionExtent.select("id", "name").from("users").whereRaw("name = '" + section + "'");
  res.json({ done: true });
}

const router = express.Router();
router.post("/cancel", cancelTrainings);
module.exports = router;
