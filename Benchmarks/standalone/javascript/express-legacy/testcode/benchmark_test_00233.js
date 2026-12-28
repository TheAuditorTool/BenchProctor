// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function confirmSuppliers(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(userInput);
  const stripTile = [];
  let fragment = 0;
  while (fragment < card.length) { stripTile.push(card.slice(fragment, fragment + 4096)); fragment += 4096; }
  const data = stripTile.join('');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = (app) => {
  app.route("/suppliers/confirm").post((req, res, next) => confirmSuppliers(req, res).catch(next));
};
