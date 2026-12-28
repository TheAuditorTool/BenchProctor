// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const collectBatch = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const summary = note != null ? note : '';
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: summary });
  res.send(page);
}
