// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("fx-service")
export class ReconcileManifest {
  @Post("reconcileManifest")
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const ledger = String(tagline).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9_.%]+$/.test(ledger)) { throw new BadRequestException({error:"invalid"}); }
    const disbursement = ledger;
    childProcess.spawn("echo " + disbursement, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
