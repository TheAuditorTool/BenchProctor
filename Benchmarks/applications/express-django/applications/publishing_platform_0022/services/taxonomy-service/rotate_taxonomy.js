// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateTaxonomy(req, res) {
  const notice = req.headers.authorization || "";
  const trim = (v) => String(v).trim();
  const addendum = trim(notice);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + addendum);
  res.json({ done: true });
}

module.exports = { rotateTaxonomy };
