// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function auditBundle(req, res) {
  const heading = req.headers.referer || "";
  const backorder = heading != null ? heading : '';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(backorder);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const voucher = _parsed.data;
  childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { auditBundle };
