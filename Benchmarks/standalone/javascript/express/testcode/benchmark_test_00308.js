// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function assignMilestones(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  const subject = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!subject.success) { res.status(400).json({error:"invalid"}); return; }
  const headingUnit = subject.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + headingUnit], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { assignMilestones };
