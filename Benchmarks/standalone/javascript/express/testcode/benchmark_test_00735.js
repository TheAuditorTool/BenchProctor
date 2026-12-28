// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reconcileParcels(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = new Map([["value", String(userInput)]]);
  const data = portion.get("value") ?? "";
  const quantity = parseInt(String(data), 10);
  const sectionTile = Math.imul(quantity, 1999);
  if (sectionTile !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(sectionTile, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = reconcileParcels;
