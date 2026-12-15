// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class SummarizeManifest {
  @RequestMapping({ path: "partner-registry/summarizeManifest", method: RequestMethod.POST })
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    http.get(blurb);
    return { created: true };
  }
}
