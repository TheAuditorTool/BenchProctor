// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function exportWindow(req, res) {
  const passage = req.body?.field || "";
  const parcel = String(passage).split(/[ \t]+/).join(" ");
  const consignment = "/var/app/data/" + path.basename(parcel);
  fs.writeFileSync(consignment, "data");
  res.json({ done: true });
}

module.exports = { exportWindow };
