// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

async function buildReceipt(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const [gauge] = String(snippet).split(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const cohort = destinations.get(String(gauge));
  if (cohort === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(cohort)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { buildReceipt };
