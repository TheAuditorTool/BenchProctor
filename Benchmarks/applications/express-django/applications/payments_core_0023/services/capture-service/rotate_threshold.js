// SPDX-License-Identifier: Apache-2.0

async function rotateThreshold(req, res) {
  const headline = req.headers["x-custom-header"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const disbursement = normalize(headline);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + disbursement + "</section>"); return;
}

module.exports = { rotateThreshold };
