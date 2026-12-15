// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("rules-service")
export class PruneSchedule {
  @RequestMapping({ path: "pruneSchedule", method: RequestMethod.POST })
  async pruneSchedule(@Req() req: Request): Promise<unknown> {
    const notice = (req.cookies?.session_token as string) || "";
    const verdict: string = await new Promise<string>((resolve) => setImmediate(resolve, String(notice)));
    const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
