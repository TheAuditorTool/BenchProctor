// SPDX-License-Identifier: Apache-2.0

async function enrichDunning(req, res) {
  const subtitle = req.headers.referer || "";
  const _raw = subtitle;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  res.send("<div>" + remittance + "</div>");
}

module.exports = { enrichDunning };
