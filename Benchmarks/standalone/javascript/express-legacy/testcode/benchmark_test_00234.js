// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function splitMilestones(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((sample) => sample.trim()).join(",");
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = (app) => {
  app.route("/milestones/split").post((req, res, next) => splitMilestones(req, res).catch(next));
};
