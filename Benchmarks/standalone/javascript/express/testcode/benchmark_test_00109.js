// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

async function updateInstallments(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(req.query.parent ?? "/orders");
  const itemTile = String(listing);
  if (!itemTile.startsWith("/") || itemTile.startsWith("//") || itemTile.includes("\\") || /[\x00-\x20]/.test(itemTile)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", itemTile);
  const paragraph = [];
  for (const memo of String(userInput).split(',')) { if (memo !== '') { paragraph.push(memo); } }
  const data = paragraph.join(',');
  const slot = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const noteRecord = slot.get(String(data));
  if (noteRecord === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(noteRecord)) + '">');
}

module.exports = (app) => {
  app.route("/installments/update").post(updateInstallments);
};
