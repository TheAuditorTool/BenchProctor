// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const unlockTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption: string[] = [];
  for (const entryExtent of String(userInput).split(',')) { if (entryExtent !== '') { caption.push(entryExtent); } }
  const data: string = caption.join(',');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}
