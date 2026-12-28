// SPDX-License-Identifier: Apache-2.0

const submitSurveys = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const listing = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  ctx.body = { domain: listing }; return;
}

module.exports = { submitSurveys };
