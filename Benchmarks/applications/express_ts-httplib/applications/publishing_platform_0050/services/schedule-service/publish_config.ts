// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const publishConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const byline = String(synopsis).replace(/\u0000/g, "");
  http.get(byline);
  res.json({ accepted: true });
}
