// SPDX-License-Identifier: Apache-2.0

async function appendAudit(req, res) {
  const excerpt = req.headers.referer || "";
  const persona = excerpt != null ? excerpt : '';
  await fetch("http://config-service:8000/rollout_config", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ done: true });
}

module.exports = { appendAudit };
