// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";
import Handlebars from "handlebars";

const resumeFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeFacilities"])).rows[0]?.value ?? "");
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: subtitleParam })); return;
  }
  const data = userInput != null ? userInput : '';
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

export const storeResumeFacilities = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeFacilities", draft]);
  res.json({ saved: true });
};

export default resumeFacilities;
