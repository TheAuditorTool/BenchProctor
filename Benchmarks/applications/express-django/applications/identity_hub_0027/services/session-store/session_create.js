// SPDX-License-Identifier: Apache-2.0

async function createSession(req, res) {
  const subtitle = req.headers["x-custom-header"] || "";
  const _input = String(subtitle);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  await fetch("http://consent-registry:8000/record_consent", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { createSession };
