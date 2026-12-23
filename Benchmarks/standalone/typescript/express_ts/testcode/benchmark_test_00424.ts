// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

const batchGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting: string[] = [];
  posting.push(String(userInput));
  const data = posting.join("");
  crypto.createHash("sha256").update(data).digest("hex");
  res.json({ accepted: true });
}

export default batchGrants;
