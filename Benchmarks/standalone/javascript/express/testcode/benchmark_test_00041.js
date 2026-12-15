// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");
const express = require("express");

async function reconcilePayouts(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

const router = express.Router();
router.post("/reconcile", reconcilePayouts);
module.exports = router;
