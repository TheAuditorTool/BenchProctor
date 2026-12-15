// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const pinAgreements = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.sanitizeHtml(caption)); return; }
  res.send("<div>" + userInput + "</div>");
}
