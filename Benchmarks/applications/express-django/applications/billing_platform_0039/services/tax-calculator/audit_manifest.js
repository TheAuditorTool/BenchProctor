// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function auditManifest(req, res) {
  const paragraph = process.env.BILLING_INPUT_0039 || "";
  const arrears = nodeUtil.format("%s", paragraph);
  fs.unlinkSync("/var/app/data/" + arrears);
  res.json({ done: true });
}

module.exports = { auditManifest };
