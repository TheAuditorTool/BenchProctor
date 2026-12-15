// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function verifyFlag(req, res) {
  const note = req.headers.referer || "";
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(note);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const handshake = _parsed.data;
  childProcess.execSync("echo " + handshake);
  res.json({ done: true });
}

module.exports = { verifyFlag };
