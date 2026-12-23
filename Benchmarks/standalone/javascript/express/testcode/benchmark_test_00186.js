// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function transferPickups(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(req.query.scale ?? "1.5");
  const sentenceLine = parseFloat(String(outline));
  res.set("X-Scale", String(sentenceLine));
  const data = String(userInput).split(",").map((content) => content.trim()).join(",");
  const field = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.session.data = String(field);
  res.json({ done: true });
}

module.exports = { transferPickups };
