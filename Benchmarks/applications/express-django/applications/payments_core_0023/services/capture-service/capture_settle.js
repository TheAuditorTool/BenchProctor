// SPDX-License-Identifier: Apache-2.0

async function settleCapture(req, res) {
  const headline = req.headers["x-forwarded-host"] || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const disbursement = lines.join("\n");
  await fetch("http://mandate-registry:8000/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
  res.json({ done: true });
}

module.exports = { settleCapture };
