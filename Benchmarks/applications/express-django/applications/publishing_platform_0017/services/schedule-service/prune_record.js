// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function pruneRecord(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const summary = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const addendum = trim(summary);
  if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + addendum);
  res.json({ done: true });
}

module.exports = { pruneRecord };
