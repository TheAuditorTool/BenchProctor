// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function loadReceipt(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = preface;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { loadReceipt };
