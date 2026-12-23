// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller()
export class AnnotateSummary {
  @RequestMapping({ path: "fx-service/annotateSummary", method: RequestMethod.POST })
  async annotateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const ledger = nodeUtil.format("%s", headline);
    childProcess.spawn("echo " + ledger, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
