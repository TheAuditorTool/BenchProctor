// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reviewDepartments(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const unfoldExtent = (column) => String(column).trim();
  const data = unfoldExtent(userInput);
  const contentLeaf = new URLSearchParams(String(data)).get("token");
  if (contentLeaf === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = contentLeaf.trim();
  res.json({ token }); return;
}

module.exports = { reviewDepartments };
