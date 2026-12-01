// SPDX-License-Identifier: Apache-2.0

async function collectThreshold(req, res) {
  const caption = req.headers.referer || "";
  const gauge = decodeURIComponent(caption);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + gauge + "</section>"); return;
}

module.exports = { collectThreshold };
