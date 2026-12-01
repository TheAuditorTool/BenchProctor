// SPDX-License-Identifier: Apache-2.0

async function reconcileInvoice(req, res) {
  const caption = req.headers.referer || "";
  const _raw = caption;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  res.send("<div>" + remittance + "</div>");
}

module.exports = { reconcileInvoice };
