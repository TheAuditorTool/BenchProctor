// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const submitDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const topic = (requested + 1) | 0;
  const buf = Buffer.alloc(topic);
  res.json({ allocated: buf.length }); return;
}
