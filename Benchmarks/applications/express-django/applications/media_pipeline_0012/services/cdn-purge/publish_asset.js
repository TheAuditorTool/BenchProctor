// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function publishAsset(req, res) {
  const passage = req.cookies.session_token || "";
  const rendition = Buffer.from(passage, "base64").toString();
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(rendition);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const montage = _parsed.data;
  childProcess.exec("echo " + montage, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { publishAsset };
