// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class ReconcileIndex {
  @Post("reconcileIndex")
  async reconcileIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const passage = joi.string().validate(requestValue).value;
    childProcess.exec("echo " + passage, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
