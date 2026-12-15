// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function planCourses(req, res) {
  const userInput = req.body.payload || "";
  const data = `${userInput}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + escapeHtml(data) + "</section>"); return;
}

module.exports = { planCourses };
