// SPDX-License-Identifier: Apache-2.0

async function publishThreshold(req, res) {
  const summary = req.headers.referer || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const addendum = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + addendum + "</div>");
}

module.exports = { publishThreshold };
