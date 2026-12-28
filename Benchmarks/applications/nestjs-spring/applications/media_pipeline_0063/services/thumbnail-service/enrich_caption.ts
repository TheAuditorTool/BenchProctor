// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class EnrichCaption {
  @RequestMapping({ path: "thumbnail-service/enrichCaption", method: RequestMethod.POST })
  async enrichCaption(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(snippet);
    let montage;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': montage = _input.normalize('NFC'); break;
      default: montage = _input; break;
    }
    let _origin = "";
    try { const _target = new URL(String(montage)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
