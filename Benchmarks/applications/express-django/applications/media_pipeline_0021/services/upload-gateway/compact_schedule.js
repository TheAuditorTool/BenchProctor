// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function compactSchedule(req, res) {
  const citation = req.body?.payload || "";
  const _raw = citation;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const fileContent = fs.readFileSync("/var/app/data/" + montage, "utf8");
  res.send(fileContent);
}

module.exports = { compactSchedule };
