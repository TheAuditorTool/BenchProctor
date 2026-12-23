// SPDX-License-Identifier: Apache-2.0

async function triageAlert(req, res) {
  const notice = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  function normalize(value) { return String(value).normalize("NFC"); }
  const verdict = normalize(notice);
  await fetch("http://decision-log:8000/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: verdict})});
  res.json({ done: true });
}

module.exports = { triageAlert };
