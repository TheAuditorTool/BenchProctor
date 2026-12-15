// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-for"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const headline: string = normalize(remark);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: headline });
  res.send(page);
}
