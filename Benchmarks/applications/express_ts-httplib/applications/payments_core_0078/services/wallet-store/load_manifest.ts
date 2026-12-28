// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const loadManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const remittance = decodeURIComponent(paragraph);
  const ledger = shared.sanitizeHtml(remittance);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + ledger + "</section>"); return;
}
