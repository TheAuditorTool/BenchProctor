// SPDX-License-Identifier: Apache-2.0

async function renderThreshold(req, res) {
  const caption = req.body.multipart_field || "";
  const fields = new Map([["value", String(caption)]]);
  const parcel = fields.get("value") ?? "";
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const consignment = destinations.get(String(parcel));
  if (consignment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(consignment), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { renderThreshold };
