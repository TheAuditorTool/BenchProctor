// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function compactProfile(req, res) {
  const subtitle = req.headers.authorization || "";
  nodeSerialize.unserialize(subtitle);
  res.json({ done: true });
}

module.exports = { compactProfile };
