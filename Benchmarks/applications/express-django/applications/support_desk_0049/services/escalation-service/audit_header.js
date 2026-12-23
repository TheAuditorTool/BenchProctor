// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function auditHeader(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const passage = joi.string().validate(requestValue).value;
  const inquiry = passage != null ? passage : '';
  if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + inquiry);
  res.json({ done: true });
}

module.exports = { auditHeader };
