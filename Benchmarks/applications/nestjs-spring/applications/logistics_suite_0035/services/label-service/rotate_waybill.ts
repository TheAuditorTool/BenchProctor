// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("label-service")
export class RotateWaybill {
  @Post("rotateWaybill")
  async rotateWaybill(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body as string) || "";
    const parcel = phrase != null ? phrase : '';
    if (!["ls", "cat", "date", "whoami"].includes(parcel)) { throw new ForbiddenException({error:'forbidden'}); }
    const consignment = parcel;
    childProcess.exec("echo " + consignment, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
