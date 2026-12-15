// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function mergeSnapshot(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(snippet);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const note = collected.join('');
  net.connect(80, new URL(String(note)).hostname);
  res.json({ done: true });
}

module.exports = { mergeSnapshot };
