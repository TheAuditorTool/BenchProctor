// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const detailSeasons = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const slot = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: outlinePage } = slot.get(String(data));
  ctx.body = { quota: outlinePage }; return;
}

const router = new Router();
router.post("/detail", detailSeasons);
module.exports = router;
