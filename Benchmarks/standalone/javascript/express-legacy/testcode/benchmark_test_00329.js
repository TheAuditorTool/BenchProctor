// SPDX-License-Identifier: Apache-2.0

async function scheduleCourses(req, res) {
  const userInput = req.headers.referer || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  res.send("<div>" + data + "</div>");
}

module.exports = scheduleCourses;
