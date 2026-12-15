// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function formatSummary(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const montage = parts.join(',');
  childProcess.exec("echo " + montage, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatSummary };
