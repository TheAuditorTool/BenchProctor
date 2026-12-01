// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function auditSchedule(req, res) {
  const note = req.headers["x-forwarded-for"] || "";
  const handshake = note != null ? note : '';
  const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
  res.send(fileContent);
}

module.exports = { auditSchedule };
