// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

export const rotateProfile = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const consignment: string = normalize(excerpt);
  const parcel = isoDompurify.sanitize(String(consignment));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
  res.send(page);
}
