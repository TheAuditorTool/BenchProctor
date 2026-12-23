// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function auditHeader(req, res) {
  const requestValue = req.body.multipart_field || "";
  const preface = joi.string().validate(requestValue).value;
  const received = { value: String(preface), receivedAt: Date.now() };
  const { value: backorder } = received;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const restock = destinations.get(String(backorder));
  if (restock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(restock), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { auditHeader };
