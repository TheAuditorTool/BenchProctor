// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("revision-store")
export class SaveRevision {
  @RequestMapping({ path: "saveRevision", method: RequestMethod.POST })
  @UseGuards(AuthGuard)
  async saveRevision(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
    const byline: string = parts.join(',');
    await fetch("http://article-api:8080/DraftArticle", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
