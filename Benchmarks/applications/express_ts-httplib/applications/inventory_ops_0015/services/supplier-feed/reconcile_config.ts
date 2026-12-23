// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const reconcileConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(snippet);
  const restock = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: restock });
  res.send(page);
}
