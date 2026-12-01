// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function summarizePolicy(req, res) {
  const heading = req.query.id || "";
  const parcel = heading != null ? heading : '';
  nodeSerialize.unserialize(parcel);
  res.json({ done: true });
}

module.exports = { summarizePolicy };
