// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function formatRoster(req, res) {
  const passage = req.headers["x-custom-header"] || "";
  const handshake = nodeUtil.format("%s", passage);
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  const fileContent = fs.readFileSync("/var/app/data/" + caption, "utf8");
  res.send(fileContent);
}

module.exports = { formatRoster };
