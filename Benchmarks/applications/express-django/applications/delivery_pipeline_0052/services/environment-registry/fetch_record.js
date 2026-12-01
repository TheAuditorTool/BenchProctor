// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function fetchRecord(req, res) {
  const synopsis = req.headers.referer || "";
  const trim = (v) => String(v).trim();
  const citation = trim(synopsis);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(citation);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const preface = _parsed.data;
  childProcess.spawn("echo " + preface, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { fetchRecord };
