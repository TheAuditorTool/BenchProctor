// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function activatePromotions(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const quoted = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(quoted + ",active\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/promotions/activate").post(activatePromotions);
};
