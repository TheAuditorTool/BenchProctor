// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function formatConfig(req, res) {
  const subject = req.headers.accept || "";
  const fields = new Map([["value", String(subject)]]);
  const byline = fields.get("value") ?? "";
  nodeSerialize.unserialize(byline);
  res.json({ done: true });
}

module.exports = { formatConfig };
