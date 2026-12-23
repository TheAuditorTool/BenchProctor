// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergeAttachment(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = (await Promise.all(String(phrase).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(dossier));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(addendum), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { mergeAttachment };
