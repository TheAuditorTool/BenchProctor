// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const summarizeBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
  const disbursement = payload.value;
  await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
