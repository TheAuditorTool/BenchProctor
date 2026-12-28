// SPDX-License-Identifier: Apache-2.0

async function archiveReport(req, res) {
  const transcript = req.headers["x-forwarded-for"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const byline = normalize(transcript);
  const addendum = byline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + addendum + "</section>"); return;
}

module.exports = { archiveReport };
