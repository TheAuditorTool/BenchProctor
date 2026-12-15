// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const reopenInstallments = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fingerprint = crypto.hash("md5", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { reopenInstallments };
