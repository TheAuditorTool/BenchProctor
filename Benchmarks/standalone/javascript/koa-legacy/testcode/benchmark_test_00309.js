// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const activateArticles = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(ctx.query.zoom ?? "1");
  const excerptRecord = parseFloat(String(listing));
  ctx.set("X-Zoom", String(excerptRecord));
  function combineField(page) { return String(page).normalize("NFC"); }
  const data = combineField(userInput);
  const chunk = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(chunk)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = activateArticles;
