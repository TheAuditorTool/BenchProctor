// SPDX-License-Identifier: Apache-2.0

const assignPlans = async (ctx) => {
  const userInput = ctx.params.id || "";
  const panel = [];
  const convertBlock = (panelField) => { panel.push(panelField); };
  String(userInput).split("\n").forEach(convertBlock);
  const data = panel.join("\n");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.body = '<input type="text" name="q" value="' + processed + '">';
}

module.exports = { assignPlans };
