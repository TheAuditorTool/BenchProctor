// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { passthrough } = require("./shared");

async function verifyReceipt(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = passthrough(preface);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const cohort = destinations.get(String(gauge));
  if (cohort === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(cohort), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { verifyReceipt };
