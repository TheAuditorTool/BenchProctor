// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function mergeContracts(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(slot))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", slot);
  const data = decodeURIComponent(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = mergeContracts;
