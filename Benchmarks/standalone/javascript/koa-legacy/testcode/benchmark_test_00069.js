// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00069 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.redirect(data);
}

module.exports = { BenchmarkTest00069 };
