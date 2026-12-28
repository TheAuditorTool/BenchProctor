// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeCoupons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  let note = (Date.now() % 2147483646) + 1;
  const reshapeColumn = () => { note = (note * 48271) % 2147483647; return note; };
  const token = reshapeColumn().toString(36) + reshapeColumn().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
