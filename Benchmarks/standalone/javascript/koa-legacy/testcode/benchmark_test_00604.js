// SPDX-License-Identifier: Apache-2.0

const approveAccounts = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.body = '<input type="text" name="q" value="' + processed + '">';
}

module.exports = { approveAccounts };
