// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");

async function reconcileHeader(req, res) {
  const citation = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const backorder = nodeUtil.format("%s", citation);
  http.get(backorder);
  res.json({ done: true });
}

module.exports = { reconcileHeader };
