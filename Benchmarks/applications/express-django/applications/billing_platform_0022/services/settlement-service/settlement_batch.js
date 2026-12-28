// SPDX-License-Identifier: Apache-2.0

async function runSettlement(req, res) {
  const memo = req.headers["x-forwarded-host"] || "";
  const remittance = String(memo).split(/[ \t]+/).join(" ");
  await fetch("http://statement-export:8000/build_statement", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { runSettlement };
