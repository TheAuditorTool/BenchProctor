// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function formatRecord(req, res) {
  const requestValue = req.body.multipart_field || "";
  const tagline = joi.string().validate(requestValue).value;
  const formText = String(tagline);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const inquiry = formData.payload;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(inquiry));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { formatRecord };
