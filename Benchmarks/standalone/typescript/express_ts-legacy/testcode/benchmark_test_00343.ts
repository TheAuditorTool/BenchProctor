// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";

export const finalizeReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = userInput;
  const data = (caption && caption.length > 0) ? caption : 'default';
  const processed = isoDompurify.sanitize(String(data));
  res.send("<div>" + processed + "</div>");
}
