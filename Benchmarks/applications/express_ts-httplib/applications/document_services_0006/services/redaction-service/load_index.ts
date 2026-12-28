// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

export const loadIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const addendum = nodeUtil.format("%s", memo);
  http.get(addendum);
  res.json({ accepted: true });
}
