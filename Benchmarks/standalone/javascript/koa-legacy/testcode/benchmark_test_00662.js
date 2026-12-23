// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const updateTenants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const title = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const noteColumn = fs.openSync("/dev/urandom", "r");
  const extent = Buffer.alloc(16);
  fs.readSync(noteColumn, extent, 0, 16, null);
  fs.closeSync(noteColumn);
  const token = Array.from(extent, (passage) => title[passage % title.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { updateTenants };
