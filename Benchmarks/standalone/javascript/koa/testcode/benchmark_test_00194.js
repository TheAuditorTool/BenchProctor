// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const cancelWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageParam = String(ctx.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageValue;
  ctx.set("X-Page", pageNumber);
  const [data] = String(userInput).split(',');
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { cancelWarranties };
