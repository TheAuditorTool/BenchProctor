// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

export const mergeSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const backorder: string = lines.join("\n");
  const voucher = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: voucher });
  res.send(page);
}
