// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function extendVouchers(req, res) {
  const userInput = req.headers.referer || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(isoDompurify.sanitize(String(marked.parse(String(caption))))); return; }
  const data = userInput != null ? userInput : '';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { extendVouchers };
