// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const exportPolicy = async (req: Request, res: Response): Promise<void> => {
  const note = (req.params.id as string) || "";
  const dossier = `${note}`;
  if (!/^(asc|desc|name|created)$/.test(String(dossier))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dossier });
  res.send(page);
}
