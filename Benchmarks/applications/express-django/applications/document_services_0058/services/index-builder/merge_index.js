// SPDX-License-Identifier: Apache-2.0

async function mergeIndex(req, res) {
  const heading = req.cookies.session_token || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(heading);
  const addendum = readInput();
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + addendum + "</section>"); return;
}

module.exports = { mergeIndex };
