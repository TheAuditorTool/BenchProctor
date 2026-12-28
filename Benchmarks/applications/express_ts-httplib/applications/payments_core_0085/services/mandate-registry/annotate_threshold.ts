// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const annotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const formText = String(preface);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const ledger = formData.payload;
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
