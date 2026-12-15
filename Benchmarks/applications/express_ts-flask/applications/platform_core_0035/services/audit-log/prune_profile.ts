// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.host as string) || "";
  const persona = nodeUtil.format("%s", subject);
  const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
