// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("platform-api")
export class ArchiveLedger {
  @RequestMapping({ path: "archiveLedger", method: RequestMethod.POST })
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    childProcess.spawn("echo " + subject, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
