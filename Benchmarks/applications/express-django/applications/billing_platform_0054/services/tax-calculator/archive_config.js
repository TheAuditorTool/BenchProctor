// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveConfig(req, res) {
  const remark = req.headers.accept || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(remark) });
  const dunning = options.value;
  if (!/^(asc|desc|name|created)$/.test(String(dunning))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + dunning);
  res.json({ done: true });
}

module.exports = { archiveConfig };
