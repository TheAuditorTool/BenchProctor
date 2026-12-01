// SPDX-License-Identifier: Apache-2.0

async function renderDigest(req, res) {
  const headline = req.query.id || "";
  const verdict = String(headline).split(/[ \t]+/).join(" ");
  const grievance = verdict.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + grievance + "</div>");
}

module.exports = { renderDigest };
