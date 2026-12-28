// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function exportCheckpoint(req, res) {
  const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parcel = nodeUtil.format("%s", phrase);
  const consignment = "/var/app/data/" + path.basename(parcel);
  fs.renameSync("/var/app/uploads/incoming.part", consignment);
  res.json({ done: true });
}

module.exports = { exportCheckpoint };
