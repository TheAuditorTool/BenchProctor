// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function batchDepartments(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(req.query.feed ?? "status");
  const note = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sectionBlock = note.get(String(feedParam));
  if (sectionBlock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", sectionBlock);
  const page = [];
  page.push(String(userInput));
  const data = page.join("");
  const row = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const snapshot = row.get(String(data));
  if (snapshot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(snapshot);
  res.json({ done: true });
}

module.exports = batchDepartments;
