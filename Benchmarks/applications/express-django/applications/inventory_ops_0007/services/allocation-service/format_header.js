// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function formatHeader(req, res) {
  const notice = req.cookies.session_token || "";
  const backorder = String(notice).split(/[ \t]+/).join(" ");
  const _record = JSON.parse(backorder);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { formatHeader };
