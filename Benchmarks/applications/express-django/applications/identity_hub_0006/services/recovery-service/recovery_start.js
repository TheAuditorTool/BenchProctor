// SPDX-License-Identifier: Apache-2.0

async function startRecovery(req, res) {
  const excerpt = req.headers["user-agent"] || "";
  const tokens = String(excerpt).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  await fetch("http://mfa-service:8000/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { startRecovery };
