// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("thumbnail-service")
export class FormatRecord {
  @Post("formatRecord")
  async formatRecord(@Req() req: Request): Promise<unknown> {
    const caption = process.env.MEDIA_INPUT_0064 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const montage: string = normalize(caption);
    childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
