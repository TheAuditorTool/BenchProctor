// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function createProducts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = [];
  for (const detailPiece of String(userInput).split(',')) { if (detailPiece !== '') { slot.push(detailPiece); } }
  const data = slot.join(',');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { createProducts };
