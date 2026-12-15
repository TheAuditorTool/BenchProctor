// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const rotatePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const text: string = String(snippet);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const bulletin: string = collected.join('');
  await fetch(String(bulletin), { redirect: "manual" });
  res.json({ accepted: true });
}
