// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class RotateConfig {
  @RequestMapping({ path: "template-store/rotateConfig", method: RequestMethod.POST })
  async rotateConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const heading = (/^([\s\S]*)$/.exec(String(passage)) as RegExpExecArray)[1];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const blurb = destinations.get(String(heading));
    if (blurb === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(blurb), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
