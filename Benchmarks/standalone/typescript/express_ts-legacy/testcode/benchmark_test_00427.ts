// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";
import { NextFunction, Router } from "express";

const updateWarranties = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateWarranties"])).rows[0]?.value ?? "");
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = shared.renderMarkdown(noteParam);
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

const storeUpdateWarranties = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateWarranties", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/update", (req: Request, res: Response, next: NextFunction): void => { updateWarranties(req, res).catch(next); });
router.post("/update/draft", (req: Request, res: Response, next: NextFunction): void => { storeUpdateWarranties(req, res).catch(next); });
export default router;
