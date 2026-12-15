// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const transcript = process.env.PLATFORM_INPUT_0056 || "";
  const reportSpec = jsYaml.load(String(transcript), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
