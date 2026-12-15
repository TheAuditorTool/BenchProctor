// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("metadata-index")
export class LoadReport {
  @Post("loadReport")
  async loadReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const note = joi.string().validate(requestValue).value;
    const montage = String(note).replace(/\u0000/g, "");
    childProcess.execFile("ls", ["-l", "--", String(montage)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
