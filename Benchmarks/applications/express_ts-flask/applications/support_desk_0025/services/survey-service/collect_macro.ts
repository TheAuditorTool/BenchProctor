// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const collectMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
  res.send(page);
}
