// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const createTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  let panelPage = (Date.now() % 2147483646) + 1;
  const deriveStack = () => { panelPage = (panelPage * 48271) % 2147483647; return panelPage; };
  const token = deriveStack().toString(36) + deriveStack().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
