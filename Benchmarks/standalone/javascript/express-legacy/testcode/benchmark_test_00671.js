// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function listPrices(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  res.json({ token }); return;
}

module.exports = { listPrices };
