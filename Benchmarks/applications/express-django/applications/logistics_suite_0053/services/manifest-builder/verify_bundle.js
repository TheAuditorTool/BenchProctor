// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function verifyBundle(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = String(heading).split(",").map((part) => part.trim()).join(",");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const consignment = destinations.get(String(parcel));
  if (consignment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.post(String(consignment), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { verifyBundle };
