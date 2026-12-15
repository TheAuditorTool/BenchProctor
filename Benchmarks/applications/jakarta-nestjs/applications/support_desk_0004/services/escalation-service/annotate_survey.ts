// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class AnnotateSurvey {
  @RequestMapping({ path: "escalation-service/annotateSurvey", method: RequestMethod.POST })
  async annotateSurvey(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    let grievance;
    try { grievance = JSON.parse(passage).value || passage; }
    catch (e) { grievance = passage; }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    fs.writeFileSync("/var/uploads/" + inquiry, "data");
    return { created: true };
  }
}
