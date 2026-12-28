// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");
const express = require("express");

async function closeBids(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = isoDompurify.sanitize(String(subtitleParam));
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

const router = express.Router();
router.post("/close", closeBids);
module.exports = router;
