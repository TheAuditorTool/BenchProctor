// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function confirmProjects(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.expanded ?? "true");
  const cellSheet = ["true", "1", "yes", "on"].includes(String(piece).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", cellSheet);
  const detail = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = detail.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  eval(data);
  res.json({ done: true });
}

module.exports = { confirmProjects };
