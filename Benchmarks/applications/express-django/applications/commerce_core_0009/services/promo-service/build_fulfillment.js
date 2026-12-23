// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function buildFulfillment(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(backorder);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const voucher = _parsed.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + voucher], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { buildFulfillment };
