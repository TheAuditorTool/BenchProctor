// SPDX-License-Identifier: Apache-2.0

async function streamActivity(req, res) {
  const tagline = process.env.WORKSPACE_INPUT_0053 || "";
  const parts = [];
  for (const token of String(tagline).split(',')) { parts.push(token); }
  const memo = parts.join(',');
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: memo})});
  res.json({ done: true });
}

module.exports = { streamActivity };
