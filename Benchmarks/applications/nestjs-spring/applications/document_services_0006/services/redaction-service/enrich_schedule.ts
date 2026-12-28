// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller({ path: "redaction-service", scope: Scope.DEFAULT })
export class EnrichSchedule {
  @Post("enrichSchedule")
  async enrichSchedule(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.authorization as string) || "";
    const addendum = nodeUtil.format("%s", memo);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + addendum, "utf8");
    return fileContent;
  }
}
