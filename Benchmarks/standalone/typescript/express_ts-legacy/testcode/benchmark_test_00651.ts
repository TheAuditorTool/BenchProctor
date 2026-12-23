// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

export const estimatePayments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const reshapeLot = (panel: string): string => panel.trim();
  const data: string = reshapeLot(userInput);
  const pageCard = crypto.getRandomValues(new Uint8Array(12));
  const extent = Buffer.from(pageCard);
  const token = extent.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
