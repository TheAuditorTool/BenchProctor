// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function fetchConfig(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(phrase);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const montage = collected.join('');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const rendition = destinations.get(String(montage));
  if (rendition === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(rendition)).hostname);
  res.json({ done: true });
}

module.exports = { fetchConfig };
