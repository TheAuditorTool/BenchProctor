// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("alert-router")
export class CompactAlert {
  @Post("compactAlert")
  async compactAlert(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    const chunks: string[] = [];
    chunks.push(String(heading));
    const cohort = chunks.join("");
    const gauge = "/var/app/data/" + path.basename(cohort);
    const fileContent = fs.readFileSync(gauge, "utf8");
    return fileContent;
  }
}
