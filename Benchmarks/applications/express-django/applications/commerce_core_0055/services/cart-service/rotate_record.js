// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function rotateRecord(req, res) {
  const transcript = req.body || "";
  let backorder;
  try { backorder = JSON.parse(transcript).value || ""; }
  catch (e) { backorder = String(transcript); }
  const voucher = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(voucher)) });
  res.send(page);
}

module.exports = { rotateRecord };
