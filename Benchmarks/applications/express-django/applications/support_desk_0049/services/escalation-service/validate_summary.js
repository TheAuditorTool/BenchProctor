// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function validateSummary(req, res) {
  const requestValue = req.headers.accept || "";
  const passage = joi.string().validate(requestValue).value;
  const payload = { raw: passage, get value() { return String(this.raw).normalize("NFC"); } };
  const inquiry = payload.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(inquiry));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { validateSummary };
