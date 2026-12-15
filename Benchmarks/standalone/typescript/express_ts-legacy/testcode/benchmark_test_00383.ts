// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const pauseLocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

export default pauseLocations;
