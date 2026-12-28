// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const summarizeChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const slot: string[] = [];
  const condenseExtent = (subjectPage: string): void => { slot.push(subjectPage); };
  String(userInput).split("\n").forEach(condenseExtent);
  const data: string = slot.join("\n");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
