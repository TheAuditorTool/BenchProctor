// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

@Controller()
export class MergeSchedule {
  @RequestMapping({ path: "risk-api/mergeSchedule", method: RequestMethod.POST })
  async mergeSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const verdict = passage != null ? passage : '';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(verdict));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const grievance = _parsed.data;
    childProcess.exec("echo " + grievance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
