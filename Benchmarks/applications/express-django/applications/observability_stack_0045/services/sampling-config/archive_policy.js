// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archivePolicy(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: heading, get value() { return String(this.raw).normalize("NFC"); } };
  const cohort = payload.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const gauge = destinations.get(String(cohort));
  if (gauge === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(gauge), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { archivePolicy };
