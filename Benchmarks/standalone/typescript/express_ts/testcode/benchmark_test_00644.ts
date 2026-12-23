// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reopenCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const sentence = zod.z.string().safeParse(requestValue);
  const userInput = sentence.success ? sentence.data : requestValue;
  const recordTile = String(userInput);
  if (!recordTile.startsWith("/") || recordTile.startsWith("//") || recordTile.includes("\\") || /[\x00-\x20]/.test(recordTile)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(recordTile);
}
