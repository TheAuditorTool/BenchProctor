// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const archiveContacts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const entry = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(entry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", entry);
  const recordBlock = String(userInput);
  let data;
  switch (recordBlock.startsWith('{') ? 'json' : 'text') {
    case 'json': data = recordBlock.normalize('NFC'); break;
    default: data = recordBlock; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}
