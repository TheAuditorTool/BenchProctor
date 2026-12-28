// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function transferListings(req, res) {
  const userInput = req.body.multipart_field || "";
  const data = nodeUtil.format("%s", userInput);
  const outlineSheet = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: titleTile, value: cellPanel } = outlineSheet.validate(data);
  if (titleTile) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(cellPanel));
  res.json({ done: true });
}

module.exports = { transferListings };
