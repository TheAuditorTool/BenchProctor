// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function BenchmarkTest00115(req, res) {
  const userInput = req.body?.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = isoDompurify.sanitize(marked.parse(data));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { BenchmarkTest00115 };
