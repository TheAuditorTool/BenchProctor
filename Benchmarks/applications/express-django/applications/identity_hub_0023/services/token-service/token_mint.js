// SPDX-License-Identifier: Apache-2.0

async function mintToken(req, res) {
  const subtitle = req.headers["x-custom-header"] || "";
  const persona = String(subtitle).split(/[ \t]+/).join(" ");
  await fetch("http://mfa-service:8000/verify_mfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { mintToken };
