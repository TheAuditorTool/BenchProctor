// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

export const validateReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const [persona] = String(passage).split(',');
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
  res.send(page);
}
