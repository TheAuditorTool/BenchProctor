// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("rate-shopper")
export class BuildIndex {
  @Post("buildIndex")
  async buildIndex(@Req() req: Request): Promise<unknown> {
    const passage = (req.query.id as string) || "";
    const parcel = nodeUtil.format("%s", passage);
    childProcess.exec("echo " + parcel, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
