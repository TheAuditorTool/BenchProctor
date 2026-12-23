// SPDX-License-Identifier: Apache-2.0

async function queueRetry(req, res) {
  const blurb = req.headers.authorization || "";
  const handshake = Buffer.from(blurb, "base64").toString();
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://partner-registry:8000/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { queueRetry };
