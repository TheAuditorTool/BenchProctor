// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function enrichMembership(req, res) {
  const requestValue = req.body?.field || "";
  const headline = joi.string().validate(requestValue).value;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(headline);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const footnote = _parsed.data;
  childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { enrichMembership };
