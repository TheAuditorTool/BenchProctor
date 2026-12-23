// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const reconcileRecord = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const rendition: string = transform(preface);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: rendition });
  res.send(page);
}
