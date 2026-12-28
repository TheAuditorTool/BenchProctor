// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

const restoreMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = userInput;
  const data = (note && note.length > 0) ? note : 'default';
  const titlePart = crypto.getRandomValues(new Uint8Array(12));
  const subjectLeaf = Buffer.from(titlePart);
  const token = subjectLeaf.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default restoreMenus;
