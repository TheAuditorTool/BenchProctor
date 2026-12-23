// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function activateReceipts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row?.name ?? "";
  res.json({ name: value }); return;
}

module.exports = (app) => {
  app.route("/receipts/activate").post((req, res, next) => activateReceipts(req, res).catch(next));
};
