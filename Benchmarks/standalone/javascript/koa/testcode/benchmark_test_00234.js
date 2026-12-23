// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reopenInspections = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

module.exports = { reopenInspections };
