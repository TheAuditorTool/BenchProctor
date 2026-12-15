// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { renderMarkdown } = require("./shared");

async function pinClinics(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(renderMarkdown(caption)); return; }
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const processed = renderMarkdown(data);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = (app) => {
  app.route("/clinics/pin").post(pinClinics);
};
