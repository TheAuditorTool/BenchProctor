// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function resolveDigest(req, res) {
  const heading = req.headers.accept || "";
  const cohort = nodeUtil.format("%s", heading);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + cohort + "</section>"); return;
}

module.exports = { resolveDigest };
