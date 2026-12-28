// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const confirmAllocations = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const noteColumn = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.compileFunction(String(noteColumn))();
  ctx.body = { ack: true };
}

module.exports = { confirmAllocations };
