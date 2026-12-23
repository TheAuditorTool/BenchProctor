// SPDX-License-Identifier: Apache-2.0

const mergeSuppliers = async (ctx) => {
  const userInput = ctx.request.body || "";
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(userInput) }).end();
}

module.exports = { mergeSuppliers };
