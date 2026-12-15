// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const archiveReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const quotation = joi.string().validate(requestValue).value;
  const remittance = (/^([\s\S]*)$/.exec(String(quotation)) as RegExpExecArray)[1];
  const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
