// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class MergeRoster {
  @Post("mergeRoster")
  async mergeRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const addendum = nodeUtil.format("%s", notice);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + addendum);
    return { created: true };
  }
}
