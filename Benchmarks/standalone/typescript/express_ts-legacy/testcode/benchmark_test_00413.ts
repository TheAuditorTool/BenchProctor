// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const approveVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const quotePart = fs.openSync("/dev/urandom", "r");
  const pageCard = Buffer.alloc(16);
  fs.readSync(quotePart, pageCard, 0, 16, null);
  fs.closeSync(quotePart);
  const token = pageCard.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
