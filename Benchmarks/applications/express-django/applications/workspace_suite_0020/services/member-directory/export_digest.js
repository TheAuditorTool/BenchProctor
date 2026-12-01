// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function exportDigest(req, res) {
  const heading = req.headers.referer || "";
  const excerpt = decodeURIComponent(heading);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(excerpt);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const snippet = _parsed.data;
  childProcess.exec("echo " + snippet, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { exportDigest };
