// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function buildManifest(req, res) {
  const blurb = req.body || "";
  const inquiry = blurb != null ? blurb : '';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(inquiry);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _parsed.data;
  childProcess.execSync("echo " + grievance);
  res.json({ done: true });
}

module.exports = { buildManifest };
