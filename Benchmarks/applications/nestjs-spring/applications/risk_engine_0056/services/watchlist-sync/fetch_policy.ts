// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("watchlist-sync")
export class FetchPolicy {
  @RequestMapping({ path: "fetchPolicy", method: RequestMethod.POST })
  async fetchPolicy(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.multipart_field as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(tagline).split("\n").forEach(collect);
    const grievance: string = lines.join("\n");
    http.get(grievance);
    return { created: true };
  }
}
