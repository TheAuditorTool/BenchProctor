// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const compactLedger = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(headline);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(handshake)) });
  res.send(page);
}
