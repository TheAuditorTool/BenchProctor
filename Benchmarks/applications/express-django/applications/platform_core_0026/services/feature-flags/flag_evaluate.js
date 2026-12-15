// SPDX-License-Identifier: Apache-2.0

async function evaluateFlag(req, res) {
  const note = process.env.PLATFORM_INPUT_0026 || "";
  const persona = note != null ? note : '';
  await fetch("http://job-service:8000/schedule_job", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ done: true });
}

module.exports = { evaluateFlag };
