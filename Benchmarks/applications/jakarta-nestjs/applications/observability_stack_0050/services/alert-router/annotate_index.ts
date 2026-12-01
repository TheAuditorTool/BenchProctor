// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("alert-router")
export class AnnotateIndex {
  @Post("annotateIndex")
  async annotateIndex(@Req() req: Request): Promise<unknown> {
    const subtitle = process.env.TELEMETRY_INPUT_0050 || "";
    const gauge = subtitle != null ? subtitle : '';
    childProcess.execFileSync("echo", [gauge]);
    return { created: true };
  }
}
