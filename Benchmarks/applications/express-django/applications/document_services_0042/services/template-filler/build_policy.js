// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function buildPolicy(req, res) {
  const subtitle = req.headers.referer || "";
  const addendum = String(subtitle).slice(0, 200);
  fs.writeFileSync("/var/uploads/" + addendum, "data");
  res.json({ done: true });
}

module.exports = { buildPolicy };
