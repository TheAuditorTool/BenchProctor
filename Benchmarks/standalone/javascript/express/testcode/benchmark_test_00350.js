// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function notifyPlans(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(req.query.board ?? "status");
  const columnPiece = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraph = columnPiece.get(String(page));
  if (paragraph === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Board", paragraph);
  const data = [String(userInput), ""].filter((fragment) => fragment.length > 0)[0] ?? "";
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { notifyPlans };
