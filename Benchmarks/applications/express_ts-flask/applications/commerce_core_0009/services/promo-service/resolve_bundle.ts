// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";

export const resolveBundle = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await shared.mq.receive("app-events"));
  const fields = new Map([["value", String(paragraph)]]);
  const backorder = fields.get("value") ?? "";
  const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
