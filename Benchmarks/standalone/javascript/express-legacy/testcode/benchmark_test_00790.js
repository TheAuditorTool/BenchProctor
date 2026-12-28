// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function rescheduleShipments(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.tool ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(slot)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Tool", slot);
  const settleGroup = (passageStack) => String(passageStack).trim();
  const data = settleGroup(userInput);
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

module.exports = { rescheduleShipments };
