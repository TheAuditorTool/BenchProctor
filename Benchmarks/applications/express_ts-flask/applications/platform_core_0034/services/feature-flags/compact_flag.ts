// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const compactFlag = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  http.get(handshake);
  res.json({ accepted: true });
}
