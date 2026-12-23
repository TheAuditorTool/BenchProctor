// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function rateUnits(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(req.query.feed ?? "status");
  const block = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const chunkStrip = block.get(String(feedParam));
  if (chunkStrip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", chunkStrip);
  const page = [];
  page.push(String(userInput));
  const data = page.join("");
  http.get(data);
  res.json({ done: true });
}

module.exports = { rateUnits };
