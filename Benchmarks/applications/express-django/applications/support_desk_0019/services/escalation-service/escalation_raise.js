// SPDX-License-Identifier: Apache-2.0

async function raiseEscalation(req, res) {
  const note = req.body.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(note);
  await fetch("http://survey-service:8000/send_survey", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { raiseEscalation };
