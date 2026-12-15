// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function fetchCheckpoint(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const restock = notice != null ? notice : '';
  if (!/^(asc|desc|name|created)$/.test(String(restock))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = restock;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(backorder)) });
  res.send(page);
}

module.exports = { fetchCheckpoint };
