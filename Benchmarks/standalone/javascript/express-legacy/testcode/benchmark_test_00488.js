// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const express = require("express");

async function closeAssets(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = [String(userInput), ""].filter((page) => page.length > 0)[0] ?? "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", (req, res, next) => closeAssets(req, res).catch(next));
module.exports = router;
