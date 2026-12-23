// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function normalizeBundle(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const paragraph = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = nodeUtil.format("%s", paragraph);
  if (!/^[a-zA-Z0-9_.%]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { normalizeBundle };
