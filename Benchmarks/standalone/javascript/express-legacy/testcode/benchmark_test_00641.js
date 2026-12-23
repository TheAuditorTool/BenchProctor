// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");
const express = require("express");

async function splitForecasts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const row = [];
  row.push(String(userInput));
  const data = row.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ done: true });
}

const router = express.Router();
router.post("/split", (req, res, next) => splitForecasts(req, res).catch(next));
module.exports = router;
