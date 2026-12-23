// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

export const transferVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption: string[] = [];
  for (const headingUnit of String(userInput).split(',')) { if (headingUnit !== '') { caption.push(headingUnit); } }
  const data: string = caption.join(',');
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}
