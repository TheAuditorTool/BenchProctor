// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function validateQuota(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const persona = (await Promise.all(String(passage).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const handshake = destinations.get(String(persona));
  if (handshake === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { validateQuota };
