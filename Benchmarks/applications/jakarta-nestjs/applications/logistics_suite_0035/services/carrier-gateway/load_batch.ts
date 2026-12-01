// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("carrier-gateway")
export class LoadBatch {
  @Post("loadBatch")
  async loadBatch(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const parcel = decodeURIComponent(phrase);
    childProcess.exec("echo " + parcel, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
