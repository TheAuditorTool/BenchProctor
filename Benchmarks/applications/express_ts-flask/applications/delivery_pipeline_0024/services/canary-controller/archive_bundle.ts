// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const archiveBundle = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-host"] as string) || "";
  const heading = passage != null ? passage : '';
  const reportSpecs = jsYaml.loadAll(String(heading), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
