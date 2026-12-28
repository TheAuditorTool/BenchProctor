// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function finalizeUnits(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", excerpt);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { finalizeUnits };
