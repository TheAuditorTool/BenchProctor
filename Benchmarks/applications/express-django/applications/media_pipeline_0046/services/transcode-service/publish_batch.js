// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function publishBatch(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const montage = lines.join("\n");
  fs.unlinkSync("/var/app/data/" + montage);
  res.json({ done: true });
}

module.exports = { publishBatch };
