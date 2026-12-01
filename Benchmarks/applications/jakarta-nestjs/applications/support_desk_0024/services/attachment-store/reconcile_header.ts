// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("attachment-store")
export class ReconcileHeader {
  @Post("reconcileHeader")
  async reconcileHeader(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["x-custom-header"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const grievance: string = normalize(summary);
    const resolved = path.resolve("/var/app/data", grievance);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const inquiry = resolved;
    fs.unlinkSync(inquiry);
    return { created: true };
  }
}
