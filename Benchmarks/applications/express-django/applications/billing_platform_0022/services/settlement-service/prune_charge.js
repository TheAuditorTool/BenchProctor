// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function pruneCharge(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(remittance)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { pruneCharge };
