// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function reconcileDigest(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
  const dunning = parts.join(',');
  childProcess.spawnSync("sh", { input: "ls -l " + dunning, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { reconcileDigest };
