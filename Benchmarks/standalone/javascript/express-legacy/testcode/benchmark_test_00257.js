// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeProjects(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const condenseTile = (notice) => String(notice).trim();
  const data = condenseTile(userInput);
  const paragraphItem = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!paragraphItem) { res.status(400).json({ error: "not an email address" }); return; }
  const content = paragraphItem[1];
  res.json({ domain: content }); return;
}

module.exports = { summarizeProjects };
