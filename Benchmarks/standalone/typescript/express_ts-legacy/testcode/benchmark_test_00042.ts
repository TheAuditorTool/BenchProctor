// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as libxmljs from "libxmljs";

export const BenchmarkTest00042 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  await libxmljs.parseXmlAsync(String(userInput), { replaceEntities: false });
  res.json({ accepted: true });
}
