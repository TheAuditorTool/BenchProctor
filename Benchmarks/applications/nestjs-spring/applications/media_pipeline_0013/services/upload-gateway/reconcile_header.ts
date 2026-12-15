// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "upload-gateway", scope: Scope.DEFAULT })
export class ReconcileHeader {
  @Post("reconcileHeader")
  async reconcileHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const montage = nodeUtil.format("%s", synopsis);
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
