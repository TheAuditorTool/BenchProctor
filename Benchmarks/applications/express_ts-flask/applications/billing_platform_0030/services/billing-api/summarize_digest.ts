// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.authorization as string) || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const arrears = tokens.join(' ');
  const remittance = isoDompurify.sanitize(marked.parse(arrears) as string);
  res.send("<div>" + remittance + "</div>");
}
