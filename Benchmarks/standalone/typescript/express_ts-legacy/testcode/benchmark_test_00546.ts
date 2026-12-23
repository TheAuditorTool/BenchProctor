// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

const duplicateCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: noteParam })); return;
  }
  const sheet: string[] = [];
  for (const panelColumn of String(userInput).split(',')) { if (panelColumn !== '') { sheet.push(panelColumn); } }
  const data: string = sheet.join(',');
  res.send("<div>" + data + "</div>");
}

export default duplicateCarriers;
