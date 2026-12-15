// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reschedulePrescriptions(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/prescriptions/reschedule").post((req, res, next) => reschedulePrescriptions(req, res).catch(next));
};
