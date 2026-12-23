// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const reopenBatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: noteParam })); return;
  }
  const snapshot: string[] = [];
  for (const summaryLine of String(userInput).split(',')) { if (summaryLine !== '') { snapshot.push(summaryLine); } }
  const data: string = snapshot.join(',');
  const processed = shared.renderMarkdown(data);
  res.send("<div>" + processed + "</div>");
}

const router = Router();
router.post("/reopen", (req: Request, res: Response, next: NextFunction): void => { reopenBatches(req, res).catch(next); });
export default router;
