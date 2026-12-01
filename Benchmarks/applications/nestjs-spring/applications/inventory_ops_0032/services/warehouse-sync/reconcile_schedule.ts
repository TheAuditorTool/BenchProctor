// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("warehouse-sync")
export class ReconcileSchedule {
  @Post("reconcileSchedule")
  async reconcileSchedule(@Req() req: Request): Promise<unknown> {
    const preface = (req.body?.variables?.input as string) || "";
    const payload = { get value() { return preface; } };
    const backorder = payload.value;
    const restock = "/var/app/data/" + path.basename(backorder);
    fs.unlinkSync(restock);
    return { created: true };
  }
}
