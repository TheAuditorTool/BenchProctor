// SPDX-License-Identifier: Apache-2.0

async function raiseEscalation(req, res) {
  const passage = (await require("./shared").mq.receive("app-events"));
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const inquiry = tokens.join(' ');
  await fetch("http://macro-service:8000/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { raiseEscalation };
