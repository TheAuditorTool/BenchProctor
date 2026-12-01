// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const BenchmarkTest00256 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  nodeSerialize.unserialize(userInput);
  res.json({ accepted: true });
}
