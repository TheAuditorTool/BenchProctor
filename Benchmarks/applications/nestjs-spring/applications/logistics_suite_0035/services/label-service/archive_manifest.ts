// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("label-service")
export class ArchiveManifest {
  @Post("archiveManifest")
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.SHIPPING_INPUT_0035 || "";
    const transform = (v: string): string => v.trim();
    const parcel: string = transform(phrase);
    childProcess.execSync("echo " + parcel);
    return { created: true };
  }
}
