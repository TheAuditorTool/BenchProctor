// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("label-service")
export class MergeCheckpoint {
  @RequestMapping({ path: "mergeCheckpoint", method: RequestMethod.POST })
  async mergeCheckpoint(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body.field as string) || "";
    const text: string = String(footnote);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const consignment: string = collected.join('');
    net.connect(80, new URL(String(consignment)).hostname);
    return { created: true };
  }
}
