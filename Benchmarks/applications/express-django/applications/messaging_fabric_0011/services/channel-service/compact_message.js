// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function compactMessage(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = String(headline).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { compactMessage };
