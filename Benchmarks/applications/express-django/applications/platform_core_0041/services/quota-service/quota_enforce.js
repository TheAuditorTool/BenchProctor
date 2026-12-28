// SPDX-License-Identifier: Apache-2.0

async function enforceQuota(req, res) {
  const passage = req.body?.field || "";
  const persona = String(passage).split(/[ \t]+/).join(" ");
  await fetch("http://job-service:8000/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ done: true });
}

module.exports = { enforceQuota };
