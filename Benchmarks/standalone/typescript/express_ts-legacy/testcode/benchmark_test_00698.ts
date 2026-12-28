// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zlib from "zlib";
import * as zod from "zod";

export const assignStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title: string[] = [];
  const condenseStack = (elementColumn: string): void => { title.push(elementColumn); };
  String(userInput).split("\n").forEach(condenseStack);
  const data: string = title.join("\n");
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}
