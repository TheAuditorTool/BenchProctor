// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { Router } from "express";
import Handlebars from "handlebars";

const rankVendors = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.renderMarkdown(caption)); return; }
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

const router = Router();
router.post("/rank/:id", rankVendors);
export default router;
