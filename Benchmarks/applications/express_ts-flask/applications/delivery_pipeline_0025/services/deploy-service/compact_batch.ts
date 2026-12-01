// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

export const compactBatch = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const footnote: string = transform(note);
  const _clean = isoDompurify.sanitize(footnote);
  const preface = _clean;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: preface });
  res.send(page);
}
