// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function batchQuotes(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", memo);
  const data = decodeURIComponent(userInput);
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { batchQuotes };
