// SPDX-License-Identifier: Apache-2.0

const trackAddresses = async (ctx) => {
  const userInput = ctx.request.body || "";
  const subject = String(userInput).slice(0, 8);
  const captionRecord = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code: captionRecord, label: subject }; return;
}

module.exports = { trackAddresses };
