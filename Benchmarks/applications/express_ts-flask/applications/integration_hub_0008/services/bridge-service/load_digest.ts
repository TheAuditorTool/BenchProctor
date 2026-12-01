// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const loadDigest = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const handshake = preface != null ? preface : '';
  const paragraph = isoDompurify.sanitize(marked.parse(handshake) as string);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + paragraph + "</section>"); return;
}
