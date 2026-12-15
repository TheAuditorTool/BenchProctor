// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(phrase);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
  res.send(page);
}
