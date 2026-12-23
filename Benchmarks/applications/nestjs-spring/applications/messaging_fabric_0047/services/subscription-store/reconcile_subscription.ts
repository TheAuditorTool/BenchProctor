// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class ReconcileSubscription {
  @Post("reconcileSubscription")
  async reconcileSubscription(@Req() req: Request): Promise<unknown> {
    const tagline = process.env.MESSAGING_INPUT_0047 || "";
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + tagline);
    return { created: true };
  }
}
