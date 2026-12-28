// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const closeWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const detail = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const segmentStack = detail.get(String(data));
  if (segmentStack === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(segmentStack);
}
