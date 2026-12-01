// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const formatProfile = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.params.id as string) || "";
  const tokens = String(excerpt).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + shared.escapeHtml(handshake) + "</section>"); return;
}
