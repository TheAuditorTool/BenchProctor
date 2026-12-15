// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const activatePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.set("Refresh", "0; url=" + String(processed)).end(); return;
}

export default activatePrescriptions;
