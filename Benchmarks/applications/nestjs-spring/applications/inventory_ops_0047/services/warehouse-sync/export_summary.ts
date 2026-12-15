// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class ExportSummary {
  @Post("exportSummary")
  async exportSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const restock = `${blurb}`;
    if (!/^(asc|desc|name|created)$/.test(String(restock))) { throw new BadRequestException({error:"invalid"}); }
    const backorder = restock;
    childProcess.execSync("echo " + backorder);
    return { created: true };
  }
}
