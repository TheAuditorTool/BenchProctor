// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const express = require("express");

async function reopenTerms(req, res) {
  const userInput = req.params.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

const router = express.Router();
router.post("/reopen/:id", (req, res, next) => reopenTerms(req, res).catch(next));
module.exports = router;
