// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function restoreBookings(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/bookings/restore").post((req, res, next) => restoreBookings(req, res).catch(next));
};
