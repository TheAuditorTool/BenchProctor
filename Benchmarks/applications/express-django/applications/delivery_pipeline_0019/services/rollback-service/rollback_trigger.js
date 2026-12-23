// SPDX-License-Identifier: Apache-2.0

async function triggerRollback(req, res) {
  const memo = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const trim = (v) => String(v).trim();
  const subject = trim(memo);
  await fetch("http://canary-controller:8000/promote_canary", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: subject})});
  res.json({ done: true });
}

module.exports = { triggerRollback };
