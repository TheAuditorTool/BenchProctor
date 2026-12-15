// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function exportConfig(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const inquiry = parts.join(',');
  childProcess.execSync("echo " + inquiry);
  res.json({ done: true });
}

module.exports = { exportConfig };
