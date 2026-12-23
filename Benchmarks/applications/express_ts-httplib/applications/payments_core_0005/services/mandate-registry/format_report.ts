// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.payload as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(transcript).split("\n").forEach(collect);
  const disbursement: string = lines.join("\n");
  const remittance = disbursement.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
  res.send(page);
}
