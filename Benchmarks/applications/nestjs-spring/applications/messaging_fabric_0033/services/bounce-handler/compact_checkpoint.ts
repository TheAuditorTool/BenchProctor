// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller()
export class CompactCheckpoint {
  @RequestMapping({ path: "bounce-handler/compactCheckpoint", method: RequestMethod.POST })
  async compactCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(headline).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(bulletin)).hostname, () => probe.close());
    return { created: true };
  }
}
