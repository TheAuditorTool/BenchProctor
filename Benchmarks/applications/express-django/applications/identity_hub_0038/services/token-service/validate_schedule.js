// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateSchedule(req, res) {
  const tagline = req.body?.item?.value || "";
  const _raw = tagline;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(persona);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const passage = _parsed.data;
  childProcess.exec("echo " + passage, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateSchedule };
