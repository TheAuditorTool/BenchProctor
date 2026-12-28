// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "cart-service", scope: Scope.DEFAULT })
export class EnrichOrder {
  @Post("enrichOrder")
  async enrichOrder(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const backorder = String(transcript).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + backorder, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
