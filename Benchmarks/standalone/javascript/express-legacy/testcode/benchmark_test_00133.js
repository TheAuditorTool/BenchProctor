// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function finalizeCategories(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.zone ?? "UTC");
  const panelTile = childProcess.execFileSync("echo", [notice]).toString().trim();
  res.set("X-Zone", panelTile);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + userInput, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { finalizeCategories };
