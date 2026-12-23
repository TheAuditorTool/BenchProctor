// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const resumeReservations = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  ctx.body = { domain }; return;
}

module.exports = resumeReservations;
