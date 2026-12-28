// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("watchlist-sync")
export class ArchiveSchedule {
  @RequestMapping({ path: "archiveSchedule", method: RequestMethod.POST })
  async archiveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const text: string = String(tagline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const grievance: string = collected.join('');
    const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    http.get(verdict);
    return { created: true };
  }
}
