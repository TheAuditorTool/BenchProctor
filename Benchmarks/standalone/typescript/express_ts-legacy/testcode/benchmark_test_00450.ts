// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const showCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const paragraph = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(paragraph)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", paragraph);
  const slotStrip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = slotStrip.value;
  const topic = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: draftColumn, value: memoItem } = topic.validate(data);
  if (draftColumn) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(memoItem) + "\n");
  res.json({ accepted: true });
}
