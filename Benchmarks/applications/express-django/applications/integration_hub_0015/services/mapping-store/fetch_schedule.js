// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function fetchSchedule(req, res) {
  const requestValue = req.headers.authorization || "";
  const note = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { fetchSchedule };
