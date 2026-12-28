// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const holdAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element: string[] = [];
  element.push(String(userInput));
  const data = element.join("");
  const passageGroup = parseInt(data, 10);
  const heading = passageGroup + 1;
  if (!(heading >= -2147483648 && heading <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const item = Buffer.alloc(heading);
  res.json({ allocated: item.length }); return;
}
