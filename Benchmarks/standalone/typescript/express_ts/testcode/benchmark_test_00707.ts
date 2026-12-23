// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { Router } from "express";

const showDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const caption = String(req.query.subtitle ?? "");
  if (caption) {
    const entryStrip = shared.sanitizeHtml(caption);
    res.send("<p>" + entryStrip + "</p>"); return;
  }
  const data = `${userInput}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

const router = Router();
router.post("/show/:id", showDevices);
export default router;
