// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class CollectCheckpoint {
  @RequestMapping({ path: "escalation-service/collectCheckpoint", method: RequestMethod.POST })
  async collectCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const tokens = String(note).split(',').filter((t) => t.length > 0);
    const grievance = tokens.join(' ');
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
