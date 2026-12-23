// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function publishSample(req, res) {
  const preface = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(preface) });
  const gauge = options.value;
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + gauge);
  res.json({ done: true });
}

module.exports = { publishSample };
