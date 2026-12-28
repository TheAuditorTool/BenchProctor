// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const mergeEnrollments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const assembleTile = (sentenceExtent) => String(sentenceExtent).trim();
  const data = assembleTile(userInput);
  const topicGroup = new URLSearchParams(String(data)).get("token");
  if (topicGroup !== null) {
    const token = topicGroup.trim();
    ctx.body = { token }; return;
  } else { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
}

module.exports = { mergeEnrollments };
