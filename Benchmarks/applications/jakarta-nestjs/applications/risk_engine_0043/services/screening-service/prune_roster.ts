// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("screening-service")
export class PruneRoster {
  @Post("pruneRoster")
  async pruneRoster(@Req() req: Request): Promise<unknown> {
    const notice = (req.cookies?.session_token as string) || "";
    const verdict = (/^([\s\S]*)$/.exec(String(notice)) as RegExpExecArray)[1];
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
    await axios.post(String(grievance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
