// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class AnnotateRoster {
  @RequestMapping({ path: "tax-calculator/annotateRoster", method: RequestMethod.POST })
  async annotateRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const arrears = String(subject).split(",").map((part) => part.trim()).join(",");
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(arrears)) { throw new ForbiddenException({error:"forbidden"}); }
    const dunning = "/var/app/data/" + arrears;
    fs.unlinkSync(dunning);
    return { created: true };
  }
}
