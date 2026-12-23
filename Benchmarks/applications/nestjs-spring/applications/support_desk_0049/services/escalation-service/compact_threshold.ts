// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class CompactThreshold {
  @Post()
  async compactThreshold(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-forwarded-host"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    await fetch(String(inquiry), { redirect: "manual" });
    return { created: true };
  }
}
