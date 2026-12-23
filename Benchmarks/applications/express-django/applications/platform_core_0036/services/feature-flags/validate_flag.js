// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function validateFlag(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = [String(blurb), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const persona = destinations.get(String(handshake));
  if (persona === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(persona), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { validateFlag };
