// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("address-validator")
export class VerifyCarrier {
  @Post("verifyCarrier")
  async verifyCarrier(@Req() req: Request): Promise<unknown> {
    const snippet = (req.cookies?.session_token as string) || "";
    const parcel = decodeURIComponent(snippet);
    if (!["ls", "cat", "date", "whoami"].includes(parcel)) { throw new ForbiddenException({error:'forbidden'}); }
    const consignment = parcel;
    childProcess.spawn("echo " + consignment, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
