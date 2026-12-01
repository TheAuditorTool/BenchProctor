// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneConfig(req, res) {
  const snippet = (req.files && req.files[0] && req.files[0].originalname) || "";
  const parcel = snippet != null ? snippet : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  fs.writeFileSync("/var/uploads/" + consignment, "data");
  res.json({ done: true });
}

module.exports = { pruneConfig };
