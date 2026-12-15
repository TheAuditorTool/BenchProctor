// SPDX-License-Identifier: Apache-2.0

const reconcileCourses = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.session.data = String(processed);
  ctx.body = { ack: true };
}

module.exports = { reconcileCourses };
