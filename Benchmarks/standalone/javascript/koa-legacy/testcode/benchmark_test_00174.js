// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const notifyTasks = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const tokenBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, tokenBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = tokenBytes.toString("hex");
  ctx.body = { token, label }; return;
}

module.exports = { notifyTasks };
