// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import Handlebars from "handlebars";

export const updateListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateListings"])).rows[0]?.value ?? "");
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: subtitleParam })); return;
  }
  const data = userInput != null ? userInput : '';
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

export const storeUpdateListings = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateListings", draft]);
  res.json({ saved: true });
};
