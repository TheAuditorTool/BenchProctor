// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function resumeVouchers(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(req.query.tab ?? "orders");
  const detailColumn = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const clause = detailColumn.get(String(excerpt));
  if (clause === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", clause);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = (app) => {
  app.route("/vouchers/resume").post((req, res, next) => resumeVouchers(req, res).catch(next));
};
