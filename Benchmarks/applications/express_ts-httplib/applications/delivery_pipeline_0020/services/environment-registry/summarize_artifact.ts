// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const summarizeArtifact = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const notice: string = normalize(summary);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(notice)) });
  res.send(page);
}
