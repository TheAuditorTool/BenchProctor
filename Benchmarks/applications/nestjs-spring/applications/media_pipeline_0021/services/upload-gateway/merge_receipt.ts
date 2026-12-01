// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("upload-gateway")
export class MergeReceipt {
  @Post("mergeReceipt")
  async mergeReceipt(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.authorization as string) || "";
    const _raw = citation;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFileSync("echo", [montage]);
    return { created: true };
  }
}
