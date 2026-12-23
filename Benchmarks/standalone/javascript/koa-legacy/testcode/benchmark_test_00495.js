// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const pinWarehouses = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const entry = String(ctx.query.label ?? "daily");
  const snapshotColumn = childProcess.execFileSync("echo", [entry]).toString().trim();
  ctx.set("X-Label", snapshotColumn);
  const [data] = String(userInput).split(',');
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { pinWarehouses };
