// SPDX-License-Identifier: Apache-2.0

async function raiseEscalation(req, res) {
  const wording = (await require("./shared").mq.receive("app-events"));
  const fields = new Map([["value", String(wording)]]);
  const grievance = fields.get("value") ?? "";
  await fetch("http://knowledge-index:8000/search_knowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { raiseEscalation };
