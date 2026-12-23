// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const tallyReviews = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = userInput;
  const data = (panel && panel.length > 0) ? panel : 'default';
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const clauseStack = '"' + cell.replace(/"/g, '""') + '"';
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + clauseStack + ",active\r\n";
}

const router = new Router();
router.post("/tally", tallyReviews);
module.exports = router;
