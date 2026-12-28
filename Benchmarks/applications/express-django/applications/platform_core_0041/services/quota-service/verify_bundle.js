// SPDX-License-Identifier: Apache-2.0

async function verifyBundle(req, res) {
  const passage = req.headers["x-forwarded-for"] || "";
  const [persona] = String(passage).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}

module.exports = { verifyBundle };
