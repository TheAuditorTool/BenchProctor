// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const batchAgreements = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.back ?? "/");
  const elementStack = String(portion);
  if (!elementStack.startsWith("/") || elementStack.startsWith("//") || elementStack.includes("\\") || /[\x00-\x20]/.test(elementStack)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", elementStack);
  const data = String(userInput).replace(/\u0000/g, "");
  res.redirect(data);
}

export default batchAgreements;
