// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "attachment-store", scope: Scope.DEFAULT })
export class FormatBundle {
  @Post("formatBundle")
  async formatBundle(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.accept as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(tagline).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    return "<div>" + inquiry + "</div>";
  }
}
