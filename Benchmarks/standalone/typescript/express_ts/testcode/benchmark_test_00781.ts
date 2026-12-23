// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const unlockProducts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage: string[] = [];
  passage.push(String(userInput));
  const data = passage.join("");
  let segmentPiece = (Date.now() % 2147483646) + 1;
  const extendStack = () => { segmentPiece = (segmentPiece * 48271) % 2147483647; return segmentPiece; };
  const token = extendStack().toString(36) + extendStack().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
