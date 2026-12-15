// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PushSyndication {
  @RequestMapping({ path: "syndication-feed/pushSyndication", method: RequestMethod.POST })
  async pushSyndication(@Req() req: Request): Promise<unknown> {
    const subject = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subject).split("\n").forEach(collect);
    const byline: string = lines.join("\n");
    await fetch("http://schedule-service:8080/SchedulePublication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
