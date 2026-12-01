// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const validateProfile = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-for"] as string) || "";
  const payload = { get value() { return caption; } };
  const remittance = payload.value;
  const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
