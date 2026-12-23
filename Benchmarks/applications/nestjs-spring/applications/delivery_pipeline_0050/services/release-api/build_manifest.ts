// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller("release-api")
export class BuildManifest {
  @RequestMapping({ path: "buildManifest", method: RequestMethod.POST })
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const _input = String(headline);
    let blurb;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': blurb = _input.normalize('NFC'); break;
      default: blurb = _input; break;
    }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const notice = destinations.get(String(blurb));
    if (notice === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(notice)).hostname, () => probe.close());
    return { created: true };
  }
}
