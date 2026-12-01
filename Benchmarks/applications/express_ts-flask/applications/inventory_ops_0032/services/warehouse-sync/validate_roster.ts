// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const validateRoster = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body as string) || "";
  const backorder = preface != null ? preface : '';
  const restock = isoDompurify.sanitize(marked.parse(backorder) as string);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: restock });
  res.send(page);
}
