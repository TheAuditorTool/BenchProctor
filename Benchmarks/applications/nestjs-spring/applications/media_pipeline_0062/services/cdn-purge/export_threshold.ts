// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("cdn-purge")
export class ExportThreshold {
  @Post("exportThreshold")
  async exportThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const rendition = `${passage}`;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
