// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import { NextFunction, Router } from "express";
import * as jsYamlJsTypes from "js-yaml-js-types";

const reopenRegistrations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = Router();
router.post("/reopen", (req: Request, res: Response, next: NextFunction): void => { reopenRegistrations(req, res).catch(next); });
export default router;
