// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const _raw = notice;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const ledger = shared.renderMarkdown(remittance);
  res.send("<div>" + ledger + "</div>");
}
