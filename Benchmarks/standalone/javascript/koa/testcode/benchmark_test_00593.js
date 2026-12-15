// SPDX-License-Identifier: Apache-2.0
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const reserveGrants = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageValue;
  ctx.set("X-Page", pageNumber);
  const xmlDoc = new (xmldom.DOMParser)().parseFromString("<users/>", "text/xml");
  xpath.select("//user[name='" + userInput + "']", xmlDoc);
  ctx.body = { ack: true };
}

module.exports = { reserveGrants };
