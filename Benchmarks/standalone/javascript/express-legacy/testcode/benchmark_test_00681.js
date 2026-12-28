// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function batchSuppliers(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = [];
  for (const slotSheet of String(userInput).split(',')) { if (slotSheet !== '') { passage.push(slotSheet); } }
  const data = passage.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/suppliers/batch").post((req, res, next) => batchSuppliers(req, res).catch(next));
};
