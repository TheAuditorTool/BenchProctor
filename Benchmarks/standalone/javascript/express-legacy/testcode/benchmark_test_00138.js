// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function extendRatings(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { extendRatings };
