// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const reconcileInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = userInput;
  const data = (extent && extent.length > 0) ? extent : 'default';
  const digest = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint: digest }); return;
}
