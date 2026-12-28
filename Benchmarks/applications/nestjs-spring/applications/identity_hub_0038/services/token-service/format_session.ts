// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class FormatSession {
  @RequestMapping({ path: "token-service/formatSession", method: RequestMethod.POST })
  async formatSession(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(tagline).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    return new StreamableFile(Buffer.from("<section>" + persona + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
