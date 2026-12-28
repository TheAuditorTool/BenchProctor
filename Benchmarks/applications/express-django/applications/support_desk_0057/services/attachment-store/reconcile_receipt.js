// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function reconcileReceipt(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = nodeUtil.format("%s", note);
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + grievance, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { reconcileReceipt };
