// SPDX-License-Identifier: Apache-2.0

async function searchKnowledge(req, res) {
  const blurb = req.body?.item?.value || "";
  const received = { value: String(blurb), receivedAt: Date.now() };
  const { value: inquiry } = received;
  await fetch("http://escalation-service:8000/raise_escalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { searchKnowledge };
