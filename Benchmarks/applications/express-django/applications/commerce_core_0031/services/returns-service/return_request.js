// SPDX-License-Identifier: Apache-2.0

async function requestReturn(req, res) {
  const remark = req.headers.referer || "";
  const _raw = remark;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://cart-service:8000/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ done: true });
}

module.exports = { requestReturn };
