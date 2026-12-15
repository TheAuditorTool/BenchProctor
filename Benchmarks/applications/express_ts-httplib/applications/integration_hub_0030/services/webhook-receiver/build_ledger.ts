// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

export const buildLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const handshake = nodeUtil.format("%s", phrase);
  http.get(handshake);
  res.json({ accepted: true });
}
