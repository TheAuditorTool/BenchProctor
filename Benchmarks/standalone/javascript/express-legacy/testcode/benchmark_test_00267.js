// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function showInvoices(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(posting)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", posting);
  const data = `${userInput}`;
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { showInvoices };
