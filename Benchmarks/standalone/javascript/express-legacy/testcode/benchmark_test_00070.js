// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function lockPrograms(req, res) {
  const userInput = req.body.field || "";
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const data = `${userInput}`;
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/programs/lock").post((req, res, next) => lockPrograms(req, res).catch(next));
};
