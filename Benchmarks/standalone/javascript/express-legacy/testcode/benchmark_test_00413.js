// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function priceQuotes(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(req.query.zone ?? "UTC");
  const snapshotBlock = childProcess.execFileSync("echo", [heading]).toString().trim();
  res.set("X-Zone", snapshotBlock);
  childProcess.exec("echo " + userInput, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = priceQuotes;
