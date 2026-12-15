// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function createTeams(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const digest = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint: digest }); return;
}

module.exports = { createTeams };
