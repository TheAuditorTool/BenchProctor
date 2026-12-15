// SPDX-License-Identifier: Apache-2.0

const reviewProjects = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const requested = parseInt(userInput, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { reviewProjects };
