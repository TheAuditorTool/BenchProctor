// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function compactWindow(req, res) {
  const preface = process.env.PUBLISHING_INPUT_0021 || "";
  const text = String(preface);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const byline = collected.join('');
  const _record = JSON.parse(byline);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { compactWindow };
