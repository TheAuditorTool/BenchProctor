// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function notifyAddresses(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", outline);
  childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { notifyAddresses };
