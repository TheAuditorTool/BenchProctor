// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function rateBudgets(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const feedParam = String(req.query.feed ?? "status");
  const snapshot = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sectionExtent = snapshot.get(String(feedParam));
  if (sectionExtent === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", sectionExtent);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { rateBudgets };
