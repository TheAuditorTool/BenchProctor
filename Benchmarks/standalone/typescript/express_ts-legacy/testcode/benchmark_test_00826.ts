// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const unlockSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo: string[] = [];
  const reshapeRow = (remarkRow: string): void => { memo.push(remarkRow); };
  String(userInput).split("\n").forEach(reshapeRow);
  const data: string = memo.join("\n");
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

export default unlockSubscriptions;
