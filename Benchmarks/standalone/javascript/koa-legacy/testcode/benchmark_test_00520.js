// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const submitMilestones = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const partColumn = zod.z.string().safeParse(requestValue);
  const userInput = partColumn.success ? partColumn.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const lodash = require("lodash");
  const tile = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...tile]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { submitMilestones };
