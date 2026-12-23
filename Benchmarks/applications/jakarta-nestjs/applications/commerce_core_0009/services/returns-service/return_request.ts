// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "returns-service", scope: Scope.DEFAULT })
export class RequestReturn {
  @Post("requestReturn")
  async requestReturn(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.orders_payload || "";
    const excerpt = joi.string().validate(requestValue).value;
    childProcess.execFile("ls", ["-l", "--", String(excerpt)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
