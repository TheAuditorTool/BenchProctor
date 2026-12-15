// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergeRoster(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
  const parcel = payload.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const consignment = destinations.get(String(parcel));
  if (consignment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(consignment), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { mergeRoster };
