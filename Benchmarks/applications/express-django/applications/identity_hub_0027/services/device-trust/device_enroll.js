// SPDX-License-Identifier: Apache-2.0

async function enrollDevice(req, res) {
  const subtitle = req.headers["x-forwarded-for"] || "";
  const persona = subtitle != null ? subtitle : '';
  await fetch("http://session-store:8000/create_session", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { enrollDevice };
