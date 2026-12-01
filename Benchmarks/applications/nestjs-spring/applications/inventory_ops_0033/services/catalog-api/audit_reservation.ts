// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("catalog-api")
export class AuditReservation {
  @Post("auditReservation")
  async auditReservation(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.authorization as string) || "";
    const backorder = citation != null ? citation : '';
    if (!["ls", "cat", "date", "whoami"].includes(backorder)) { throw new ForbiddenException({error:'forbidden'}); }
    const restock = backorder;
    childProcess.execSync("echo " + restock);
    return { created: true };
  }
}
