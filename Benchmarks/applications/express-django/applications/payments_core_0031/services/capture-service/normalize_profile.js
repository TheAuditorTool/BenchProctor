// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function normalizeProfile(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const disbursement = lines.join("\n");
  const remittance = "/var/app/data/" + path.basename(disbursement);
  fs.writeFileSync(remittance, "data");
  res.json({ done: true });
}

module.exports = { normalizeProfile };
