// SPDX-License-Identifier: Apache-2.0

async function lookupOrder(req, res) {
  const paragraph = req.cookies.session_token || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(paragraph);
  const backorder = readInput();
  await fetch("http://checkout-gateway:8000/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ done: true });
}

module.exports = { lookupOrder };
