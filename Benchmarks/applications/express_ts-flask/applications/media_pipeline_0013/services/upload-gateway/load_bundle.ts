// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const loadBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
