// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function validateCaption(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const montage = decodeURIComponent(remark);
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { validateCaption };
