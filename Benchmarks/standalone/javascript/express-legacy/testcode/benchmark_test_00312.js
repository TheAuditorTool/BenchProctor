// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function prioritizePatients(req, res) {
  const userInput = req.body || "";
  const data = Buffer.from(userInput, "base64").toString();
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/patients/prioritize").post((req, res, next) => prioritizePatients(req, res).catch(next));
};
