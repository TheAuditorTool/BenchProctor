// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("reservation-service")
export class HoldReservation {
  @Post("holdReservation")
  async holdReservation(@Req() req: Request): Promise<unknown> {
    const remark = req.body.inventory_payload || "";
    if (!["ls", "cat", "date", "whoami"].includes(remark)) { throw new ForbiddenException({error:'forbidden'}); }
    const restock = remark;
    childProcess.exec("echo " + restock, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
