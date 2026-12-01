// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const BenchmarkTest00219 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const reportSpec = jsYaml.load(String(userInput), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
