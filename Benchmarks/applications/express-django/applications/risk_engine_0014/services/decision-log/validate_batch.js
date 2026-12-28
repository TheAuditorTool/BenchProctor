// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function validateBatch(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(summary)]]);
  const grievance = fields.get("value") ?? "";
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  await fetch(String(verdict), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { validateBatch };
