// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const normalizePolicy = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.referer as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(tagline);
  const memo: string = readInput();
  const note = isoDompurify.sanitize(marked.parse(memo) as string);
  res.send("<div>" + note + "</div>");
}
