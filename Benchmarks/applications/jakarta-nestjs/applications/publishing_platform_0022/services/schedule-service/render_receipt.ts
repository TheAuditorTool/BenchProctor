// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class RenderReceipt {
  @Post("renderReceipt")
  async renderReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const addendum = String(notice).replace(/\u0000/g, "");
    childProcess.execFile("ls", ["-l", "--", String(addendum)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
