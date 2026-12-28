// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergeSchedule(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const [rendition] = String(memo).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + rendition + "</div>");
}

module.exports = { mergeSchedule };
