// SPDX-License-Identifier: Apache-2.0

const restoreDispatches = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const panelLeaf = String(data).slice(0, 8);
  const extent = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code: extent, label: panelLeaf }; return;
}

module.exports = { restoreDispatches };
