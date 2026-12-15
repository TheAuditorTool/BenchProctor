// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const exportManifest = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const consignment = blurb != null ? blurb : '';
  const _clean = isoDompurify.sanitize(String(consignment));
  const parcel = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + parcel + "</section>"); return;
}
