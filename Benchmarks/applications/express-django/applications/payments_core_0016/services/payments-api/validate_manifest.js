// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateManifest(req, res) {
  const passage = req.cookies.session_token || "";
  const _raw = passage;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(remittance);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + disbursement, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { validateManifest };
