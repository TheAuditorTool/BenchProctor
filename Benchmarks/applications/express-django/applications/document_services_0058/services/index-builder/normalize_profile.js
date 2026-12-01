// SPDX-License-Identifier: Apache-2.0

async function normalizeProfile(req, res) {
  const heading = req.body?.payload || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(heading);
  const addendum = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  res.send("<div>" + dossier + "</div>");
}

module.exports = { normalizeProfile };
