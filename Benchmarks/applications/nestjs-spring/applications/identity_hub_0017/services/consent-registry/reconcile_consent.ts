// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class ReconcileConsent {
  @Post()
  async reconcileConsent(@Req() req: Request): Promise<unknown> {
    const notice = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(notice).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
    return fileContent;
  }
}
