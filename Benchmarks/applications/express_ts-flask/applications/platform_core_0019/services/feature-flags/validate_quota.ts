// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const validateQuota = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const persona = Buffer.from(passage, "base64").toString();
  const handshake = isoDompurify.sanitize(marked.parse(persona) as string);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
