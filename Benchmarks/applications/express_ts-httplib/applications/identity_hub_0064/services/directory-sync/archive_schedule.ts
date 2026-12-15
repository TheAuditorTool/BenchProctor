// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

export const archiveSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
  res.send(page);
}
