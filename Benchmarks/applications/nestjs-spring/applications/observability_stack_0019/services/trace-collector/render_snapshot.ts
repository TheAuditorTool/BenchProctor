// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("trace-collector")
export class RenderSnapshot {
  @RequestMapping({ path: "renderSnapshot", method: RequestMethod.POST })
  async renderSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const [cohort] = String(heading).split(',');
    const gauge = "/var/app/data/" + path.basename(cohort);
    const fileContent = fs.readFileSync(gauge, "utf8");
    return fileContent;
  }
}
