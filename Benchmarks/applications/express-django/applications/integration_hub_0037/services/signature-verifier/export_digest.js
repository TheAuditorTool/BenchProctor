// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function exportDigest(req, res) {
  const heading = process.env.INTEGRATIONS_INPUT_0037 || "";
  const handshake = String(heading).split(",").map((part) => part.trim()).join(",");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + handshake);
  res.json({ done: true });
}

module.exports = { exportDigest };
