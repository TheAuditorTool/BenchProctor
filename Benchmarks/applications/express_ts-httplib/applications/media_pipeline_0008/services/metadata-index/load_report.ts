// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const loadReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const montage = nodeUtil.format("%s", note);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: montage });
  res.send(page);
}
