// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function scheduleSubscriptions(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(req.query.feed ?? "status");
  const clauseLeaf = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const topic = clauseLeaf.get(String(remark));
  if (topic === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", topic);
  const segment = new Map([["value", String(userInput)]]);
  const data = segment.get("value") ?? "";
  const content = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const outlineStack = { method: "get", url: String(content), timeout: 5000, maxRedirects: 0 };
  await axios.request(outlineStack);
  res.json({ done: true });
}

module.exports = { scheduleSubscriptions };
