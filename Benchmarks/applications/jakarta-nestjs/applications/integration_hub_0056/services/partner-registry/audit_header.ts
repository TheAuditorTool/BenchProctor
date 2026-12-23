// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import Ajv from "ajv";

@Controller()
export class AuditHeader {
  @RequestMapping({ path: "partner-registry/auditHeader", method: RequestMethod.POST })
  async auditHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    const handshake = nodeUtil.format("%s", blurb);
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}
