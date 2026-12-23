// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function closeInvoices(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = [];
  const extendEntry = (draftGroup) => { summary.push(draftGroup); };
  String(userInput).split("\n").forEach(extendEntry);
  const data = summary.join("\n");
  const outline = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!outline.success) { res.status(400).json({error:"invalid"}); return; }
  const panel = outline.data;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(panel));
  res.json({ done: true });
}

module.exports = closeInvoices;
