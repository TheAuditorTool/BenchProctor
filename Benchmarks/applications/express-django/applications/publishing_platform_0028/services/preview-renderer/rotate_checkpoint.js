// SPDX-License-Identifier: Apache-2.0

async function rotateCheckpoint(req, res) {
  const phrase = req.cookies.session_token || "";
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const byline = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(byline));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(addendum), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { rotateCheckpoint };
