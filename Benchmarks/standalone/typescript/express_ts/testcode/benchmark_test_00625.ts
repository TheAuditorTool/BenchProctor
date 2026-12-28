// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const batchChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = subtitleParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const data = nodeUtil.format("%s", userInput);
  const processed = shared.sanitizeHtml(data);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}
