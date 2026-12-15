// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const Router = require("@koa/router");

const detailItineraries = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

const router = new Router();
router.post("/detail", detailItineraries);
module.exports = router;
