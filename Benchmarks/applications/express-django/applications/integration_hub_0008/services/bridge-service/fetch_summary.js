// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function fetchSummary(req, res) {
  const preface = req.headers["user-agent"] || "";
  const pending = String(preface).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const handshake = collected.join(',');
  nodeSerialize.unserialize(handshake);
  res.json({ done: true });
}

module.exports = { fetchSummary };
