// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

const extendReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell: string = String(userInput);
  const contentUnit: string[] = [];
  let sentence = 0;
  while (sentence < cell.length) { contentUnit.push(cell.slice(sentence, sentence + 4096)); sentence += 4096; }
  const data: string = contentUnit.join('');
  net.connect(80, new URL(String(data)).hostname);
  res.json({ accepted: true });
}

export default extendReceipts;
