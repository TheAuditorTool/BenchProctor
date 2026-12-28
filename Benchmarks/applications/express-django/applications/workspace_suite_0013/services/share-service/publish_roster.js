// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function publishRoster(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const memo = Buffer.from(notice, "base64").toString();
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + memo + "</section>"); return;
}

module.exports = { publishRoster };
