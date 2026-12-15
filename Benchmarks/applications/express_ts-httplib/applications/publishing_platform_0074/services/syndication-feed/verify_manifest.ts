// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const verifyManifest = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.params.id as string) || "";
  const byline = `${preface}`;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: byline });
  res.send(page);
}
