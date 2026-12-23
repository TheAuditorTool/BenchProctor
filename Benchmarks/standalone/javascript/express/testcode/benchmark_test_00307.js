// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const joi = require("joi");

async function createSegments(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = [];
  for (const fieldItem of String(userInput).split(',')) { if (fieldItem !== '') { cell.push(fieldItem); } }
  const data = cell.join(',');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  res.json({ done: true });
}

module.exports = { createSegments };
