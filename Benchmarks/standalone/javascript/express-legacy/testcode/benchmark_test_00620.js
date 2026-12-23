// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function reassignClinics(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(subject))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", subject);
  const data = [String(userInput), ""].filter((listingExtent) => listingExtent.length > 0)[0] ?? "";
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/clinics/reassign").post((req, res, next) => reassignClinics(req, res).catch(next));
};
