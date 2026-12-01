// SPDX-License-Identifier: Apache-2.0

async function enrichCheckpoint(req, res) {
  const citation = req.headers["user-agent"] || "";
  const _raw = citation;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const arrears = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}

module.exports = { enrichCheckpoint };
