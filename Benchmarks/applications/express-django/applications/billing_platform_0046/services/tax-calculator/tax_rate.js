// SPDX-License-Identifier: Apache-2.0

async function computeTax(req, res) {
  const remark = (await require("./shared").mq.receive("app-events"));
  let remittance;
  try { remittance = JSON.parse(remark).value || ""; }
  catch (e) { remittance = String(remark); }
  await fetch("http://dunning-service:8000/send_dunning_notice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { computeTax };
