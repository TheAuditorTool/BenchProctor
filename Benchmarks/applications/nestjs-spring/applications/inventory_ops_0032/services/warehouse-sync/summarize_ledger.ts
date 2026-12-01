// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("warehouse-sync")
export class SummarizeLedger {
  @Post("summarizeLedger/:id")
  async summarizeLedger(@Req() req: Request): Promise<unknown> {
    const preface = (req.params.id as string) || "";
    if (!["ls", "cat", "date", "whoami"].includes(preface)) { throw new ForbiddenException({error:'forbidden'}); }
    const restock = preface;
    childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
