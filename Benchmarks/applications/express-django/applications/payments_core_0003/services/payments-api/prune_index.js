// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function pruneIndex(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^(asc|desc|name|created)$/.test(String(notice))) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + notice).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { pruneIndex };
