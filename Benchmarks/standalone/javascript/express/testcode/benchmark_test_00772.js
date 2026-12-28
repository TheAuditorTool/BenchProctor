// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function assignPatients(req, res) {
  const userInput = req.query.id || "";
  const field = String(req.query.format ?? "short");
  const summaryPage = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: snapshot, value: summaryBlock } = summaryPage.validate(field);
  if (snapshot) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", summaryBlock);
  function arrangePanel(cellStrip) { return String(cellStrip).normalize("NFC"); }
  const data = arrangePanel(userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = (app) => {
  app.route("/patients/assign").post(assignPatients);
};
