// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function summarizeReport(req, res) {
  const snippet = req.cookies.session_token || "";
  const restock = snippet != null ? snippet : '';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(restock);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const backorder = _parsed.data;
  childProcess.execSync("echo " + backorder);
  res.json({ done: true });
}

module.exports = { summarizeReport };
