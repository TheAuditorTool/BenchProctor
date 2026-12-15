// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const closeTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const recordCount = parseInt(String(data), 10);
  const tableBytes = (recordCount * 64) >>> 0;
  if (tableBytes !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(tableBytes);
  res.json({ allocated: table.byteLength }); return;
}

export default closeTours;
