// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function annotateManifest(req, res) {
  const remark = req.body || "";
  const montage = String(remark).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + montage, "utf8");
  res.send(fileContent);
}

module.exports = { annotateManifest };
