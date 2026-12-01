// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("alert-router")
export class ReconcileDigest {
  @Post("reconcileDigest")
  async reconcileDigest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const gauge: string = transform(subtitle);
    childProcess.execSync("echo " + gauge);
    return { created: true };
  }
}
