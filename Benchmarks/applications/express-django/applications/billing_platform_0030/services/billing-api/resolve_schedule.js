// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function resolveSchedule(req, res) {
  const snippet = req.cookies.session_token || "";
  const [arrears] = String(snippet).split(',');
  nodeSerialize.unserialize(arrears);
  res.json({ done: true });
}

module.exports = { resolveSchedule };
