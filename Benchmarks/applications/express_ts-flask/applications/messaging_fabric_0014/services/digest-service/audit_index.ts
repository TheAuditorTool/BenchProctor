// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";

export const auditIndex = async (req: Request, res: Response): Promise<void> => {
  const summary = (await shared.mq.receive("app-events"));
  const bulletin = String(summary).replace(/\u0000/g, "");
  const reportSpecs = jsYaml.loadAll(String(bulletin), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
