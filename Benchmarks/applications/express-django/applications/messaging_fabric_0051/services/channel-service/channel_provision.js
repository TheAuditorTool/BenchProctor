// SPDX-License-Identifier: Apache-2.0

async function provisionChannel(req, res) {
  const caption = req.body || "";
  const parts = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin = parts.join(',');
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://bounce-handler:8000/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { provisionChannel };
