// SPDX-License-Identifier: Apache-2.0

async function registerEnvironment(req, res) {
  const summary = req.headers.origin || "";
  const _input = String(summary);
  let notice;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': notice = _input.normalize('NFC'); break;
    default: notice = _input; break;
  }
  await fetch("http://changelog-builder:8000/build_changelog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: notice})});
  res.json({ done: true });
}

module.exports = { registerEnvironment };
