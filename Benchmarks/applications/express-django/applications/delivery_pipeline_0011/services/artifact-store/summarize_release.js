// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function summarizeRelease(req, res) {
  const passage = req.headers["x-forwarded-host"] || "";
  const phrase = String(passage).split(/[ \t]+/).join(" ");
  const _record = JSON.parse(phrase);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { summarizeRelease };
