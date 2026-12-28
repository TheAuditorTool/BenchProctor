// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class ArchiveReceipt {
  @RequestMapping({ path: "presence-hub/archiveReceipt", method: RequestMethod.POST })
  async archiveReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const _obj: Record<string, string> = { payload: note };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const footnote: string = _obj[_field];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const phrase = destinations.get(String(footnote));
    if (phrase === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(phrase), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
