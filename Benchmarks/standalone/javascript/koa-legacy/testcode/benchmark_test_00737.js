// SPDX-License-Identifier: Apache-2.0

const resumeDiscounts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).split(",").map((heading) => heading.trim()).join(",");
  const sampleGroup = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = sampleGroup;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { ctx.status = 400; ctx.body = { error: "out of range" }; return; }
  const buf = Buffer.alloc(requested + 1);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { resumeDiscounts };
