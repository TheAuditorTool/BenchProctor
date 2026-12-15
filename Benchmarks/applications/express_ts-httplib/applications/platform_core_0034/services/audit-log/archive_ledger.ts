// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

export const archiveLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const handshake: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
  res.send(page);
}
