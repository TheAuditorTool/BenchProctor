// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const BenchmarkTest00344 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}
