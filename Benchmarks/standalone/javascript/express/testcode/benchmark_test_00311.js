// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function scheduleTours(req, res) {
  const requestValue = req.params.id || "";
  const entry = zod.z.string().safeParse(requestValue);
  const userInput = entry.success ? entry.data : requestValue;
  const textLeaf = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(textLeaf)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", textLeaf);
  const segment = String(userInput).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(segment) + "\n");
  res.json({ done: true });
}

module.exports = { scheduleTours };
