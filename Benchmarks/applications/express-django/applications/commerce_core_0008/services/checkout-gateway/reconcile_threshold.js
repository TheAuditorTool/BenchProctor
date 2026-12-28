// SPDX-License-Identifier: Apache-2.0

async function reconcileThreshold(req, res) {
  const snippet = req.body?.multipart_field || "";
  const voucher = String(snippet).split("\n").reduce(function onInput(text, line, index) { return index === 0 ? line : text + "\n" + line; }, "");
  await fetch(String(voucher), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { reconcileThreshold };
