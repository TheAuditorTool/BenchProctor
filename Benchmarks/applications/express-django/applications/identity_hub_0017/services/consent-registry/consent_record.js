// SPDX-License-Identifier: Apache-2.0

async function recordConsent(req, res) {
  const notice = (req.files && req.files[0] && req.files[0].originalname) || "";
  await fetch("http://mfa-service:8000/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: notice})});
  res.json({ done: true });
}

module.exports = { recordConsent };
