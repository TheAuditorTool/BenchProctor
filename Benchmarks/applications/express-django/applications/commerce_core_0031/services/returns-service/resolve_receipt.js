// SPDX-License-Identifier: Apache-2.0

async function resolveReceipt(req, res) {
  const remark = req.headers["x-forwarded-for"] || "";
  const formData = Object.freeze({ payload: remark });
  const voucher = formData.payload;
  JSON.parse(voucher);
  res.json({ done: true });
}

module.exports = { resolveReceipt };
