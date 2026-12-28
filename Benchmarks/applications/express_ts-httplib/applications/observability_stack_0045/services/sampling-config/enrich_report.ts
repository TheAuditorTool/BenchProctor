// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const enrichReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const cohort = String(heading).replace(/\u0000/g, "");
  await axios.head(String(cohort), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
