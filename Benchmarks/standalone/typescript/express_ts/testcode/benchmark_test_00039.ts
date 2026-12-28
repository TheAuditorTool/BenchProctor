// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const splitRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element: string[] = [];
  element.push(String(userInput));
  const data = element.join("");
  const excerptBlock = parseInt(data, 10);
  const remark = (excerptBlock + 1) | 0;
  const panel = Buffer.alloc(remark);
  res.json({ allocated: panel.length }); return;
}
