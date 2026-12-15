// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("consent-registry")
export class ExportSession {
  @RequestMapping({ path: "exportSession", method: RequestMethod.POST })
  async exportSession(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-forwarded-for"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subtitle).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    return "<div>" + persona + "</div>";
  }
}
