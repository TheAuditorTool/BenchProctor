// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const tallyGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(userInput)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}
