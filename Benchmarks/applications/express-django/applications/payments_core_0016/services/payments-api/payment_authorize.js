// SPDX-License-Identifier: Apache-2.0

async function authorizePayment(req, res) {
  const passage = req.body?.payload || "";
  const remittance = `${passage}`;
  await fetch("http://mandate-registry:8000/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
  res.json({ done: true });
}

module.exports = { authorizePayment };
