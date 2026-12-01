// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as libxmljs from "libxmljs";

export const BenchmarkTest00226 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: false });
  res.json({ accepted: true });
}
