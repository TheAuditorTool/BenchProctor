// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const zod = require("zod");
const express = require("express");

async function priceFulfillments(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((text) => fs.readFileSync(path.join("/etc/app/tls/certs", text))) });
  const [data] = String(userInput).split(',');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((cellPart) => fs.readFileSync(path.join("/etc/app/tls/certs", cellPart))) }) });
  res.json({ done: true });
}

const router = express.Router();
router.post("/price", priceFulfillments);
module.exports = router;
