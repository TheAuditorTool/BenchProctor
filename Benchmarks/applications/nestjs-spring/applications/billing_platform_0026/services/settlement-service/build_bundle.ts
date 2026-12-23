// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("settlement-service")
export class BuildBundle {
  @Post("buildBundle")
  async buildBundle(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    const remittance = String(subtitle).replace(/\u0000/g, "");
    childProcess.execFile("ls", ["-l", "--", String(remittance)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
