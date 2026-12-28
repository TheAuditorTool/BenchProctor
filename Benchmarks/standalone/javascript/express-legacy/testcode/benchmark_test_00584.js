// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function trackTransfers(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const quote = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = quote;
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  res.json({ name: value }); return;
}

module.exports = (app) => {
  app.route("/transfers/track").post((req, res, next) => trackTransfers(req, res).catch(next));
};
