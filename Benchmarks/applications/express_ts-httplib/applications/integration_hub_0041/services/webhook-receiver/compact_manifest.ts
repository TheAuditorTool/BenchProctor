// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(synopsis);
  const _clean = shared.sanitizeHtml(handshake);
  const note = _clean;
  res.send("<div>" + note + "</div>");
}
