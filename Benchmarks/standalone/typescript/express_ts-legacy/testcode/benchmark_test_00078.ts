// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reserveTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const settleRecord = (row: string): string => row.trim();
  const data: string = settleRecord(userInput);
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}
