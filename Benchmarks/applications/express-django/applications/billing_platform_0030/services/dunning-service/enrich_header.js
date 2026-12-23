// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function enrichHeader(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = String(snippet).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + arrears, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { enrichHeader };
