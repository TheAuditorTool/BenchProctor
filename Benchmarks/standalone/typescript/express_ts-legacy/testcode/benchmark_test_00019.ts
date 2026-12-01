// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as libxmljs from "libxmljs";

export const BenchmarkTest00019 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const data = userInput != null ? userInput : '';
  await libxmljs.parseXmlAsync(String(data), { replaceEntities: false });
  res.json({ accepted: true });
}
