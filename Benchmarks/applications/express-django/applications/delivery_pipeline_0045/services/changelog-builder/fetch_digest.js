// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function fetchDigest(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  globalThis.currentInput = paragraph;
  function readCurrentInput() { return String(globalThis.currentInput ?? ""); }
  const tagline = readCurrentInput();
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(tagline));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(wording), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchDigest };
