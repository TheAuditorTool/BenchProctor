// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class ArchiveConfig {
  @Post("archiveConfig")
  async archiveConfig(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const gauge: string = transform(snippet);
    fs.copyFileSync("/var/app/data/" + gauge, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
