// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pauseDepartments(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(req.query.feed ?? "status");
  const detailGroup = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const segment = detailGroup.get(String(topic));
  if (segment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", segment);
  const posting = new Map([["value", String(userInput)]]);
  const data = posting.get("value") ?? "";
  const axios = require("axios");
  const content = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(content);
  res.json({ done: true });
}

module.exports = pauseDepartments;
