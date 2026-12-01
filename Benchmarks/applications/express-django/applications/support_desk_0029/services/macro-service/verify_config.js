// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function verifyConfig(req, res) {
  const transcript = process.env.SUPPORT_INPUT_0029 || "";
  const payload = { get value() { return transcript; } };
  const inquiry = payload.value;
  const grievance = "/var/app/data/" + path.basename(inquiry);
  fs.unlinkSync(grievance);
  res.json({ done: true });
}

module.exports = { verifyConfig };
