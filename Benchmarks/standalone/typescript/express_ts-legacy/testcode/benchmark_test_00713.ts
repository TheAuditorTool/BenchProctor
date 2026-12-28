// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveMemberships = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const piece: string = String(userInput);
  const memoBlock: string[] = [];
  let row = 0;
  while (row < piece.length) { memoBlock.push(piece.slice(row, row + 4096)); row += 4096; }
  const data: string = memoBlock.join('');
  const requested = parseInt(data, 10);
  const notice = (requested + 1) | 0;
  const buf = Buffer.alloc(notice);
  res.json({ allocated: buf.length }); return;
}
