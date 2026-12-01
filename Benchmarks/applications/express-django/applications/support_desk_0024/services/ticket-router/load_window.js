// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function loadWindow(req, res) {
  const summary = req.headers["x-custom-header"] || "";
  const grievance = String(summary).replace(/\u0000/g, "");
  const _clean = isoDompurify.sanitize(grievance);
  const inquiry = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + inquiry + "</section>"); return;
}

module.exports = { loadWindow };
