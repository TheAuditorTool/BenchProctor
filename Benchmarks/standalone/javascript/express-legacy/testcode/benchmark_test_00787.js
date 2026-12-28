// SPDX-License-Identifier: Apache-2.0

async function detailTerms(req, res) {
  const userInput = req.headers.accept || "";
  const extent = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(extent))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", extent);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { detailTerms };
