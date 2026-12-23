// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const snippet = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const gauge = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", snippet);
  const reportSpecs = jsYaml.loadAll(String(gauge), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
