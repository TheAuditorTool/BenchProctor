// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const lockReturns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(req.query.parent ?? "/orders");
  const partPanel = String(posting);
  if (!partPanel.startsWith("/") || partPanel.startsWith("//") || partPanel.includes("\\") || /[\x00-\x20]/.test(partPanel)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", partPanel);
  const sample: string = String(userInput);
  const memoBlock: string[] = [];
  let noticeRow = 0;
  while (noticeRow < sample.length) { memoBlock.push(sample.slice(noticeRow, noticeRow + 4096)); noticeRow += 4096; }
  const data: string = memoBlock.join('');
  const snapshotBatch = String(data);
  if (!snapshotBatch.startsWith("/") || snapshotBatch.startsWith("//") || snapshotBatch.includes("\\") || /[\x00-\x20]/.test(snapshotBatch)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(snapshotBatch)).end(); return;
}
