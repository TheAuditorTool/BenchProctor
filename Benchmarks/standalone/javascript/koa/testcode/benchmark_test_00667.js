// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const createArticles = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = userInput;
  const data = (panel && panel.length > 0) ? panel : 'default';
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { createArticles };
