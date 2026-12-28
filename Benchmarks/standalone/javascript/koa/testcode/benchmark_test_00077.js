// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const unlockRosters = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((segment) => segment.length > 0)[0] ?? "";
  ctx.redirect(data);
}

module.exports = { unlockRosters };
