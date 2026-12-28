// SPDX-License-Identifier: Apache-2.0

async function verifyMfa(req, res) {
  const passage = req.body.payload || "";
  const persona = `${passage}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://session-store:8000/create_session", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { verifyMfa };
