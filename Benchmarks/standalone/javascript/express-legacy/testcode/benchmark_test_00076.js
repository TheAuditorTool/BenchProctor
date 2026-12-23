// SPDX-License-Identifier: Apache-2.0

async function notifyStores(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const knex = require("knex");
  const outline = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await outline.raw("SELECT * FROM users WHERE id = :id", { id: data });
  res.json({ done: true });
}

module.exports = { notifyStores };
