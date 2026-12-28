// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const express = require("express");

async function confirmPrograms(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const tenantParam = String(req.query.tenant ?? "main");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(tenantParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((caption) => fs.readFileSync(path.join("/etc/app/tls/certs", caption))) });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmPrograms(req, res).catch(next));
module.exports = router;
