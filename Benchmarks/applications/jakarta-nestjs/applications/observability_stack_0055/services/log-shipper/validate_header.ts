// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller({ path: "log-shipper", scope: Scope.DEFAULT })
export class ValidateHeader {
  @Post("validateHeader")
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const notice = process.env.TELEMETRY_INPUT_0055 || "";
    const gauge = String(notice).split(/[ \t]+/).join(" ");
    childProcess.execFile("ls", ["-l", "--", String(gauge)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
