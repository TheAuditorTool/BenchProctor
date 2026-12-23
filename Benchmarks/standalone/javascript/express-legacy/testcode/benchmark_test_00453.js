// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function unlockRentals(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(text))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", text);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

module.exports = { unlockRentals };
