// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller({ path: "quota-service", scope: Scope.DEFAULT })
export class RotateHeader {
  @Post("rotateHeader")
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const persona = String(subject).replace(/\u0000/g, "");
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + persona], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
