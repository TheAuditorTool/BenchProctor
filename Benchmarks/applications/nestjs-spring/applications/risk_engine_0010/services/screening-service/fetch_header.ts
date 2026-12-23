// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class FetchHeader {
  @RequestMapping({ path: "screening-service/fetchHeader", method: RequestMethod.POST })
  async fetchHeader(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const text: string = String(passage);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const verdict: string = collected.join('');
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(verdict)).hostname, () => probe.close());
    return { created: true };
  }
}
