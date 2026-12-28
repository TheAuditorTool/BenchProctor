// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const extendGuests = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const subject = String(req.query.channel ?? "web");
  const topicItem = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: title, value: item } = topicItem.validate(subject);
  if (title) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", item);
  const settlePanel = (clause: string): string => clause.trim();
  const data: string = settlePanel(userInput);
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

export default extendGuests;
