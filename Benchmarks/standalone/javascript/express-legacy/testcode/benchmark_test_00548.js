// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function confirmReceipts(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = strip.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { confirmReceipts };
