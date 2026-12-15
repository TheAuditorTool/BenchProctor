// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function queueFulfillment(req, res) {
  const snippet = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const trim = (v) => String(v).trim();
  const voucher = trim(snippet);
  await fetch("http://cart-service:8000/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ done: true });
}

module.exports = { queueFulfillment };
