// SPDX-License-Identifier: Apache-2.0

async function syncDirectory(req, res) {
  const passage = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(passage);
  await fetch("http://profile-api:8000/update_profile", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { syncDirectory };
