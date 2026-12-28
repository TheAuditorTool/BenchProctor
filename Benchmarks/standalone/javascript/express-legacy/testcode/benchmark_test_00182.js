// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rankWarehouses(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = String(req.query.topic ?? "start");
  const cellLeaf = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(entry));
  res.set("X-Topic", cellLeaf);
  const data = [String(userInput), ""].filter((sentence) => sentence.length > 0)[0] ?? "";
  const strip = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const posting = strip.get(String(data));
  if (posting === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(posting), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { rankWarehouses };
