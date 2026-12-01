// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("fx-service")
export class FormatConfig {
  @Post("formatConfig")
  async formatConfig(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.PAYMENTS_INPUT_0036 || "";
    childProcess.spawn("echo " + tagline, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
