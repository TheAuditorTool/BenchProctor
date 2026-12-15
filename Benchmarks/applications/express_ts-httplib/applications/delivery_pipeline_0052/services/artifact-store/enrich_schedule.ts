// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.params.id as string) || "";
  const preface = synopsis.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: preface });
  res.send(page);
}
