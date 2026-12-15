// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function verifyReceipt(req, res) {
  const headline = req.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const ledger = trim(headline);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(ledger)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = ledger;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
  res.send(page);
}

module.exports = { verifyReceipt };
