// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function confirmProposals(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", heading);
  const data = `${userInput}`;
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { confirmProposals };
