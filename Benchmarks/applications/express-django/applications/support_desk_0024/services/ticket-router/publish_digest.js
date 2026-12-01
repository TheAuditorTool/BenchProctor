// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function publishDigest(req, res) {
  const summary = req.body || "";
  const grievance = String(summary).slice(0, 200);
  nodeSerialize.unserialize(grievance);
  res.json({ done: true });
}

module.exports = { publishDigest };
