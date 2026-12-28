// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const collectRecord = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers["x-custom-header"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const addendum: string = normalize(wording);
  const dossier = shared.sanitizeHtml(addendum);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + dossier + "</section>"); return;
}
