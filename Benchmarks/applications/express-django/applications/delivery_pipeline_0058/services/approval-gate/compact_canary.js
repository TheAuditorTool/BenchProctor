// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function compactCanary(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const summary = normalize(footnote);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + summary, "utf8");
  res.send(fileContent);
}

module.exports = { compactCanary };
