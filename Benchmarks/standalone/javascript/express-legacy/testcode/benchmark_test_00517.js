// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function restoreSegments(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", item);
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const outlineField = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(outlineField) + "\n");
  res.json({ done: true });
}

module.exports = { restoreSegments };
