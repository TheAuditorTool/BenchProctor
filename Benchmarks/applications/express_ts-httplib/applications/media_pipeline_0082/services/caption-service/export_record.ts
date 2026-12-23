// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const exportRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(subtitle));
  const montage = chunks.join("");
  await axios.create({ baseURL: String(montage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
