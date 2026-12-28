// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function duplicateMemberships(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const portion = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(portion));
  res.json({ done: true });
}

const router = express.Router();
router.post("/duplicate", (req, res, next) => duplicateMemberships(req, res).catch(next));
module.exports = router;
