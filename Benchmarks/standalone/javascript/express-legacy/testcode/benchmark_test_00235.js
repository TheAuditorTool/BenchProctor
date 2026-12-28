// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function lockVehicles(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.%]+$/.test(slot)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", slot);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { lockVehicles };
