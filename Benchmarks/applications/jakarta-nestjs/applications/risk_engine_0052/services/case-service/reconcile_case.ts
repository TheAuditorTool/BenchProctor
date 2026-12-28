// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "case-service", scope: Scope.DEFAULT })
export class ReconcileCase {
  @Post("reconcileCase")
  async reconcileCase(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const memo = joi.string().validate(requestValue).value;
    let verdict;
    try { verdict = JSON.parse(memo).value || memo; }
    catch (e) { verdict = memo; }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + verdict);
    return { created: true };
  }
}
