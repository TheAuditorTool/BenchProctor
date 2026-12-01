// SPDX-License-Identifier: Apache-2.0

async function rolloutConfig(req, res) {
  const subtitle = req.headers.authorization || "";
  const persona = String(subtitle).slice(0, 200);
  await fetch("http://platform-api:8000/provision_tenant", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ done: true });
}

module.exports = { rolloutConfig };
