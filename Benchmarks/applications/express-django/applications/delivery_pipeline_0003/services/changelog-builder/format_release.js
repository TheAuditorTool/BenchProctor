// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function formatRelease(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const [headline] = String(caption).split(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const notice = destinations.get(String(headline));
  if (notice === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(notice), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { formatRelease };
