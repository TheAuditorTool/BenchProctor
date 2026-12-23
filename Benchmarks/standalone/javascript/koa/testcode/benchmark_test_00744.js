// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const restoreSeasons = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const block = [];
  const convertRecord = (chunkPanel) => { block.push(chunkPanel); };
  String(userInput).split("\n").forEach(convertRecord);
  const data = block.join("\n");
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { restoreSeasons };
