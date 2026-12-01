// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as vm from "node:vm";

export const BenchmarkTest00337 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const data = nodeUtil.format("%s", userInput);
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}
