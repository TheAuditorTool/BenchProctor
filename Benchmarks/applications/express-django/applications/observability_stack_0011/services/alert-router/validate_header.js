// SPDX-License-Identifier: Apache-2.0

async function validateHeader(req, res) {
  const caption = req.body?.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const gauge = normalize(caption);
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + cohort + "</section>"); return;
}

module.exports = { validateHeader };
