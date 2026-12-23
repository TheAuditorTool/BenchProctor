// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const renderLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const _raw = heading;
  const restock = (_raw && _raw.length > 0) ? _raw : 'default';
  await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
