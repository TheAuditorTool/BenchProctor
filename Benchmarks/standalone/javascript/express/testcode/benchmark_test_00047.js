// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const express = require("express");

async function unlockArticles(req, res) {
  const userInput = req.body?.payload || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

const router = express.Router();
router.post("/unlock", unlockArticles);
module.exports = router;
