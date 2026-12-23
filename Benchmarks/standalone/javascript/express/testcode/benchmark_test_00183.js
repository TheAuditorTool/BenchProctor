// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const express = require("express");

async function extendPlans(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

const router = express.Router();
router.post("/extend", extendPlans);
module.exports = router;
