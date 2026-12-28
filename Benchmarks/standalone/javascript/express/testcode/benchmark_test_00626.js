// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function rankCourses(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph = String(req.query.feed ?? "status");
  const headingBlock = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const page = headingBlock.get(String(paragraph));
  if (page === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", page);
  const data = Buffer.from(userInput, "hex").toString();
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { rankCourses };
