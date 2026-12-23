// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("caption-service")
export class CompactBundle {
  @RequestMapping({ path: "compactBundle", method: RequestMethod.POST })
  async compactBundle(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body.multipart_field as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(phrase).split("\n").forEach(collect);
    const montage: string = lines.join("\n");
    http.get(montage);
    return { created: true };
  }
}
