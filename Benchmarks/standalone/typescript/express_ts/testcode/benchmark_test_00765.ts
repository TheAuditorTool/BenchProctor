// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const transferAllocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  await fetch(String(data), { redirect: "manual" });
  res.json({ accepted: true });
}

export default transferAllocations;
