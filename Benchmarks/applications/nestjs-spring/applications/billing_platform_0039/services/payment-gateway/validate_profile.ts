// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "payment-gateway", scope: Scope.DEFAULT })
export class ValidateProfile {
  @Post("validateProfile")
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
    const arrears: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + arrears);
    return { created: true };
  }
}
