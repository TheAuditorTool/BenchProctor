// SPDX-License-Identifier: Apache-2.0

async function sendSurvey(req, res) {
  const heading = req.headers["x-custom-header"] || "";
  const _raw = heading;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://support-api:8000/create_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { sendSurvey };
