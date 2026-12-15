// SPDX-License-Identifier: Apache-2.0

async function mintToken(req, res) {
  const citation = req.headers["x-forwarded-host"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(citation);
  await fetch("http://recovery-service:8000/start_recovery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { mintToken };
