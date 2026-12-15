// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const zod = require("zod");
const express = require("express");

async function planFleets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan", (req, res, next) => planFleets(req, res).catch(next));
module.exports = router;
