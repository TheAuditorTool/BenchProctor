// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

const planPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

export default planPortfolios;
