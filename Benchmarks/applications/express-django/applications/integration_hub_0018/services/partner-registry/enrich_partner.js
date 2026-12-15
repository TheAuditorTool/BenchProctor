// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function enrichPartner(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const [handshake] = String(note).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const blurb = handshake;
  childProcess.spawnSync("sh", { input: "ls -l " + blurb, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { enrichPartner };
