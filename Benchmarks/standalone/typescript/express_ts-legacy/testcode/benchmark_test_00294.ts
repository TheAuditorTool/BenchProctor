// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const detailShifts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const topic = String(req.query.channel ?? "web");
  const contentLine = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: block, value: content } = contentLine.validate(topic);
  if (block) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", content);
  const panel = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = panel.value;
  const memoBlock = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(memoBlock));
  res.json({ accepted: true });
}
