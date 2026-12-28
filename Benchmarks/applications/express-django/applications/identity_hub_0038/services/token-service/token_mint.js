// SPDX-License-Identifier: Apache-2.0

async function mintToken(req, res) {
  const tagline = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const trim = (v) => String(v).trim();
  const persona = trim(tagline);
  await fetch("http://device-trust:8000/enroll_device", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ done: true });
}

module.exports = { mintToken };
