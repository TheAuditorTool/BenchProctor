// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const estimateFacilities = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const phrase = String(req.query.back ?? "/");
  const pagePanel = String(phrase);
  if (!pagePanel.startsWith("/") || pagePanel.startsWith("//") || pagePanel.includes("\\") || /[\x00-\x20]/.test(pagePanel)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", pagePanel);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.status(302).set("Location", String(data)).end(); return;
}

export default estimateFacilities;
