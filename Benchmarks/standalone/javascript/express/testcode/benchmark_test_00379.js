// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function batchTasks(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(req.query.layout ?? "index.html");
  const textPanel = "/var/app/data/" + path.basename(page);
  res.set("X-Layout", fs.existsSync(textPanel) ? "custom" : "standard");
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  res.json({ done: true });
}

module.exports = { batchTasks };
