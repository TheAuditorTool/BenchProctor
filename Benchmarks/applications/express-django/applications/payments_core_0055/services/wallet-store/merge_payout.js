// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergePayout(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(remark);
  const remittance = _carrier.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const disbursement = destinations.get(String(remittance));
  if (disbursement === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(disbursement), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { mergePayout };
