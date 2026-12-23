// SPDX-License-Identifier: Apache-2.0

async function runDeploy(req, res) {
  const headline = req.headers["user-agent"] || "";
  const chunks = [];
  chunks.push(String(headline));
  const tagline = chunks.join("");
  await fetch("http://environment-registry:8000/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
  res.json({ done: true });
}

module.exports = { runDeploy };
