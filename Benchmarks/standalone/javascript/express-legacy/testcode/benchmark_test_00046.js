// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function activateCredits(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraphBatch = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = paragraphBatch.value;
  if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { activateCredits };
