// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const loadThreshold = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.query.id as string) || "";
  const tokens = String(excerpt).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  const _clean = isoDompurify.sanitize(persona);
  const handshake = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
