// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function publishReceipt(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const persona = new TextDecoder("utf-8").decode(Buffer.from(excerpt, "utf-8"));
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(persona));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(wording), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { publishReceipt };
