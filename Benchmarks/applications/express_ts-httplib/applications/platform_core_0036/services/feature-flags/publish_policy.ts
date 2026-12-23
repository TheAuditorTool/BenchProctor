// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

export const publishPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const handshake = String(blurb).replace(/\u0000/g, "");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: handshake });
  res.send(page);
}
