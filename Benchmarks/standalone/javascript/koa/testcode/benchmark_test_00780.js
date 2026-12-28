// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const resumeTeams = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(ctx.query.device ?? "unknown");
  const subjectEntry = String(heading).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + subjectEntry);
  const data = [String(userInput), ""].filter((topic) => topic.length > 0)[0] ?? "";
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { resumeTeams };
