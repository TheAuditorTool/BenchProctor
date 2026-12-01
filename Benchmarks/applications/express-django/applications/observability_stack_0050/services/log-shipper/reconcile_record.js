// SPDX-License-Identifier: Apache-2.0

async function reconcileRecord(req, res) {
  const subtitle = req.body || "";
  const gauge = Buffer.from(subtitle, "base64").toString();
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  res.send("<div>" + cohort + "</div>");
}

module.exports = { reconcileRecord };
