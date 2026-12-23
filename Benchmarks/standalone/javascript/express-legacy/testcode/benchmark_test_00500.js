// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reopenPatients(req, res) {
  const userInput = req.body || "";
  const data = Buffer.from(userInput, "base64").toString();
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/patients/reopen").post((req, res, next) => reopenPatients(req, res).catch(next));
};
