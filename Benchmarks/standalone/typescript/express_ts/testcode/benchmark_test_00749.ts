// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

const confirmDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const excerpt = zod.z.string().safeParse(requestValue);
  const userInput = excerpt.success ? excerpt.data : requestValue;
  const portionExtent = String(userInput).split(',').filter((passage) => passage.length > 0);
  const data = portionExtent.join(' ');
  const note = crypto.getRandomValues(new Uint8Array(12));
  const record = Buffer.from(note);
  const token = record.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default confirmDonations;
