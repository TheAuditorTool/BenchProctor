// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "wallet-store", scope: Scope.DEFAULT })
export class RotateRoster {
  @Post("rotateRoster")
  async rotateRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const notice = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const disbursement: string = normalize(notice);
    if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + disbursement);
    return { created: true };
  }
}
