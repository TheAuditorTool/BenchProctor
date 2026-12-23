// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reschedulePackages(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", heading);
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { reschedulePackages };
