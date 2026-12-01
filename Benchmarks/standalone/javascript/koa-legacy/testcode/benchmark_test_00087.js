// SPDX-License-Identifier: Apache-2.0

const BenchmarkTest00087 = async (ctx) => {
  const userInput = ctx.query.id || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  ctx.body = "<div>" + processed + "</div>";
}

module.exports = { BenchmarkTest00087 };
