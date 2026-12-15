// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function compactConfig(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const disbursement = trim(headline);
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  const ledger = disbursement;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: ledger });
  res.send(page);
}

module.exports = { compactConfig };
