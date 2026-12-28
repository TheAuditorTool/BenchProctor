// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function assignBatches(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const condensePiece = (record) => String(record).trim();
  const data = condensePiece(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/assign", (req, res, next) => assignBatches(req, res).catch(next));
module.exports = router;
