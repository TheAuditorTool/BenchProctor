// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";

export const BenchmarkTest00261 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const data = nodeUtil.format("%s", userInput);
  http.get(data);
  res.json({ accepted: true });
}
