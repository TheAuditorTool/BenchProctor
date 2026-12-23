// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function lockAppointments(req, res) {
  const userInput = req.body || "";
  const topic = userInput;
  const data = (topic && topic.length > 0) ? topic : 'default';
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { lockAppointments };
