// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function verifyReport(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^(asc|desc|name|created)$/.test(String(synopsis))) { res.status(400).json({error:"invalid"}); return; }
  const addendum = synopsis;
  childProcess.execSync("echo " + addendum);
  res.json({ done: true });
}

module.exports = { verifyReport };
