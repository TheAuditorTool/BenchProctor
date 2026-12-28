// SPDX-License-Identifier: Apache-2.0

async function triggerRollback(req, res) {
  const note = req.body?.item?.value || "";
  const trim = (v) => String(v).trim();
  const summary = trim(note);
  await fetch("http://deploy-service:8000/run_deploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ done: true });
}

module.exports = { triggerRollback };
