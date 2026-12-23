// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function publishRoster(req, res) {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _input = String(subject);
  let arrears;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': arrears = _input.normalize('NFC'); break;
    default: arrears = _input; break;
  }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + arrears);
  res.json({ done: true });
}

module.exports = { publishRoster };
