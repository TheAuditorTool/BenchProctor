// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const exportDevice = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-forwarded-host"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
