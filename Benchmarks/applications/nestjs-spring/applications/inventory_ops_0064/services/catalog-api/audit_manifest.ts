// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("catalog-api")
export class AuditManifest {
  @RequestMapping({ path: "auditManifest", method: RequestMethod.POST })
  async auditManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const _obj: Record<string, string> = { payload: caption };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const restock: string = _obj[_field];
    const outbound = { method: "get", url: String(restock), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
