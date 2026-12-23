// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller()
export class AnnotateManifest {
  @RequestMapping({ path: "rules-service/annotateManifest", method: RequestMethod.POST })
  async annotateManifest(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    const grievance = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subtitle);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(grievance)) { throw new ForbiddenException({error:"forbidden"}); }
    const verdict = "/var/app/data/" + grievance;
    fs.createReadStream(verdict).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
