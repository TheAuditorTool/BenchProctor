// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function rescheduleProjects(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/projects/reschedule").post((req, res, next) => rescheduleProjects(req, res).catch(next));
};
