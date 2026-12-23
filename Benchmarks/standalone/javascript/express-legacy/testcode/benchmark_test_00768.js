// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function reopenJobs(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.format ?? "short");
  const blockColumn = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: heading, value: section } = blockColumn.validate(text);
  if (heading) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", section);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { reopenJobs };
