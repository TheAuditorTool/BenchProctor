// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const summarizeSession = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const persona = `${excerpt}`;
  await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
