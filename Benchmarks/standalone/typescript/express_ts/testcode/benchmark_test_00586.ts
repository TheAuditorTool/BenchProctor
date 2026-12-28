// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const mergeTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = cell.value;
  const summaryLeaf = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const item = summaryLeaf.get(String(data));
  if (!item) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota: sheetStrip } = item;
  res.json({ quota: sheetStrip }); return;
}
