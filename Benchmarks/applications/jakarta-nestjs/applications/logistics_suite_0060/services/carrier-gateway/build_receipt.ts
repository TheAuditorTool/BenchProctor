// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("carrier-gateway")
export class BuildReceipt {
  @Post("buildReceipt")
  async buildReceipt(@Req() req: Request): Promise<unknown> {
    const wording = (req.cookies?.session_token as string) || "";
    const parcel = Buffer.from(wording, "hex").toString();
    if (!["ls", "cat", "date", "whoami"].includes(parcel)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawnSync("sh", { input: "ls -l " + parcel, encoding: "utf8" });
    return { created: true };
  }
}
