// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateHeader(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = excerpt;
  const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + consignment);
  res.json({ done: true });
}

module.exports = { validateHeader };
