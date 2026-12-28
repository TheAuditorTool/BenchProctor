// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const activateTrips = async (ctx) => {
  const userInput = ctx.params.id || "";
  const excerpt = userInput;
  const data = (excerpt && excerpt.length > 0) ? excerpt : 'default';
  const columnPanel = String(data).slice(0, 8);
  const snapshotLot = fs.openSync("/dev/urandom", "r");
  const recordGroup = Buffer.alloc(16);
  fs.readSync(snapshotLot, recordGroup, 0, 16, null);
  fs.closeSync(snapshotLot);
  const token = recordGroup.toString("hex");
  ctx.body = { token, label: columnPanel }; return;
}

module.exports = activateTrips;
