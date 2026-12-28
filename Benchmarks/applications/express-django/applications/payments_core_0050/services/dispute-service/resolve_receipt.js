// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function resolveReceipt(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const [ledger] = String(wording).split(',');
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(ledger);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = _parsed.data;
  childProcess.exec("echo " + disbursement, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { resolveReceipt };
