// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as net from "net";

@Controller("release-api")
export class EnrichRelease {
  @RequestMapping({ path: "enrichRelease", method: RequestMethod.POST })
  async enrichRelease(@Req() req: Request): Promise<unknown> {
    const headline = (await shared.mq.receive("app-events"));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const blurb: string = normalize(headline);
    net.connect(80, new URL(String(blurb)).hostname);
    return { created: true };
  }
}
