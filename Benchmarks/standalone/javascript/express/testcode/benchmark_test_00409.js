// SPDX-License-Identifier: Apache-2.0

async function confirmSegments(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = profile.address.city.toUpperCase();
  res.json({ city }); return;
}

module.exports = confirmSegments;
