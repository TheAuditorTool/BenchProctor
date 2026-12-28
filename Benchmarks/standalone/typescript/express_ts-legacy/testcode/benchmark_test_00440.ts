// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const detailDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(req.query.parent ?? "/orders");
  const segmentSlip = String(sample);
  if (!segmentSlip.startsWith("/") || segmentSlip.startsWith("//") || segmentSlip.includes("\\") || /[\x00-\x20]/.test(segmentSlip)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", segmentSlip);
  const posting: string = String(userInput);
  const page: string[] = [];
  let quote = 0;
  while (quote < posting.length) { page.push(posting.slice(quote, quote + 4096)); quote += 4096; }
  const data: string = page.join('');
  res.status(302).set("Location", String(data)).end(); return;
}
