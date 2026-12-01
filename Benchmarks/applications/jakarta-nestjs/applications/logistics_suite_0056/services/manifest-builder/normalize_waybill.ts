// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("manifest-builder")
export class NormalizeWaybill {
  @Post("normalizeWaybill")
  async normalizeWaybill(@Req() req: Request): Promise<unknown> {
    const snippet = (req.cookies?.session_token as string) || "";
    const parcel = decodeURIComponent(snippet);
    childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
