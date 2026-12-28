// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "screening-service", scope: Scope.DEFAULT })
export class ResolveDigest {
  @Post("resolveDigest")
  async resolveDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(remark);
    childProcess.execSync("echo " + grievance);
    return { created: true };
  }
}
