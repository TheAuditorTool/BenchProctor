// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function resolveReceipt(req, res) {
  const quotation = req.headers.accept || "";
  const grievance = nodeUtil.format("%s", quotation);
  res.send(String(grievance).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = { resolveReceipt };
