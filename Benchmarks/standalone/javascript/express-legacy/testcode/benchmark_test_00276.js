// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveSegments(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(detail)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", detail);
  const [data] = String(userInput).split(',');
  const paragraphExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!paragraphExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const listing = paragraphExtent.data;
  req.app.set("announcement", String(listing));
  res.json({ done: true });
}

module.exports = { archiveSegments };
