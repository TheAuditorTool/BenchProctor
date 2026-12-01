// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00006 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  ctx.body = "<div>" + processed + "</div>";
}

module.exports = { BenchmarkTest00006 };
