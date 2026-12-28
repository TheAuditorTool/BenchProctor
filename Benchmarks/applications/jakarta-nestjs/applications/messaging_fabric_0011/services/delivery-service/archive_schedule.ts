// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "delivery-service", scope: Scope.DEFAULT })
export class ArchiveSchedule {
  @Post("archiveSchedule")
  async archiveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    let bulletin;
    try { bulletin = JSON.parse(headline).value || headline; }
    catch (e) { bulletin = headline; }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + bulletin, "data");
    return { created: true };
  }
}
