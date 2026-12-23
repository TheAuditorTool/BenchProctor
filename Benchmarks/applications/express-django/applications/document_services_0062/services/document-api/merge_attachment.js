// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function mergeAttachment(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const [dossier] = String(excerpt).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(dossier)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + dossier, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { mergeAttachment };
