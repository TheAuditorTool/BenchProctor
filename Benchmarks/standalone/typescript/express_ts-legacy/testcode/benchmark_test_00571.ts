// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";

export const splitReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.parent ?? "/orders");
  const snapshotUnit = String(entry);
  if (!snapshotUnit.startsWith("/") || snapshotUnit.startsWith("//") || snapshotUnit.includes("\\") || /[\x00-\x20]/.test(snapshotUnit)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", snapshotUnit);
  const posting = String(userInput);
  let data;
  switch (posting.startsWith('{') ? 'json' : 'text') {
    case 'json': data = posting.normalize('NFC'); break;
    default: data = posting; break;
  }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">');
}
