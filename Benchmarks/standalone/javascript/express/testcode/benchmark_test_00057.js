// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function pauseWishlists(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(req.query.source ?? "catalog");
  const panelCard = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remark = panelCard.get(String(posting));
  if (remark === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Source", remark);
  const topic = String(userInput).split(',').filter((clause) => clause.length > 0);
  const data = topic.join(' ');
  http.get(data);
  res.json({ done: true });
}

module.exports = { pauseWishlists };
