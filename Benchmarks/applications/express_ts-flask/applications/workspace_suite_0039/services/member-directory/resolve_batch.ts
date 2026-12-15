// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const resolveBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const heading: string = transform(headline);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  const footnote = heading;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: footnote });
  res.send(page);
}
