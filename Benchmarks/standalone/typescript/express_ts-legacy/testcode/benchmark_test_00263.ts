// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as libxmljs from "libxmljs";

export const BenchmarkTest00263 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: true });
  res.json({ accepted: true });
}
