// SPDX-License-Identifier: Apache-2.0

async function summarizeStatement(req, res) {
  const subtitle = req.headers.referer || "";
  const _raw = subtitle;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const arrears = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + arrears + "</div>");
}

module.exports = { summarizeStatement };
