// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as joi from "joi";

export const mergeIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const note = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(note));
  const grievance = chunks.join("");
  net.connect(80, new URL(String(grievance)).hostname);
  res.json({ accepted: true });
}
