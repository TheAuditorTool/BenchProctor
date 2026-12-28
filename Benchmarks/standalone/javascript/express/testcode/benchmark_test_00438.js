// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const express = require("express");

async function reopenCollections(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(paragraph) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((chunkPart) => fs.readFileSync(path.join("/etc/app/tls/certs", chunkPart))) }) });
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

const router = express.Router();
router.post("/reopen", reopenCollections);
module.exports = router;
