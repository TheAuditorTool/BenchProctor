// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function compactReport(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = heading != null ? heading : '';
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const consignment = destinations.get(String(parcel));
  if (consignment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(consignment), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { compactReport };
