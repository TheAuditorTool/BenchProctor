// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const renderBundle = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  const handshake = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
  res.send(page);
}
