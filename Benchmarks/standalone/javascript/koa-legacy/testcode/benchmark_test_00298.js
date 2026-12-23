// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const updateMenus = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function collectField(page) { return String(page).normalize("NFC"); }
  const data = collectField(userInput);
  const segmentLeaf = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const remark = segmentLeaf.get(String(data));
  if (remark === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.append("Refresh", "0; url=" + String(remark));
  ctx.status = 200;
}

const router = new Router();
router.post("/update", updateMenus);
module.exports = router;
