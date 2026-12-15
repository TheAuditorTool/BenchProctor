// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function listInspections(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { listInspections };
