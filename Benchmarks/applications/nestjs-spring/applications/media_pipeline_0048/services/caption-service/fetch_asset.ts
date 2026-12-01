// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("caption-service")
export class FetchAsset {
  @Post("fetchAsset")
  async fetchAsset(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers["x-custom-header"] as string) || "";
    const rendition = subject != null ? subject : '';
    childProcess.exec("echo " + rendition, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
