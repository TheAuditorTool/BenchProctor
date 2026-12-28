// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const zod = require("zod");

async function rotateIndex(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const dunning = nodeUtil.format("%s", citation);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(dunning);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const remittance = _parsed.data;
  childProcess.exec("echo " + remittance, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { rotateIndex };
