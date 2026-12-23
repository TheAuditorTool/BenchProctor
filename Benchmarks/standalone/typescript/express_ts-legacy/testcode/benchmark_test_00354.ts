// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const settleProposals = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const quote = String(req.query.channel ?? "web");
  const entryPanel = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: field, value: panel } = entryPanel.validate(quote);
  if (field) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", panel);
  const topic = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = topic.value;
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
