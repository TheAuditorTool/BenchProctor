// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const remittance = decodeURIComponent(memo);
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: remittance });
  res.send(page);
}
