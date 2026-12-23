// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class AnnotateSnapshot {
  @Post("annotateSnapshot")
  async annotateSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const consignment = String(excerpt).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(consignment))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + consignment, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
