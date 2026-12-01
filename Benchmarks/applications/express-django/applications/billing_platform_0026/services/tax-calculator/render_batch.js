// SPDX-License-Identifier: Apache-2.0

async function renderBatch(req, res) {
  const subtitle = req.headers["x-forwarded-for"] || "";
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const remittance = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}

module.exports = { renderBatch };
