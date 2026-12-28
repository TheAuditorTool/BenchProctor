// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const transferCampaigns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((snapshot) => snapshot.length > 0)[0] ?? "";
  const partExtent = String(data);
  if (!partExtent.startsWith("/") || partExtent.startsWith("//") || partExtent.includes("\\") || /[\x00-\x20]/.test(partExtent)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(partExtent);
}
