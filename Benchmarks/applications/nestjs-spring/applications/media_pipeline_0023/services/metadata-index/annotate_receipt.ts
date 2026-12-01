// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("metadata-index")
export class AnnotateReceipt {
  @Post("annotateReceipt")
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const quotation = (req.body.field as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const montage: string = normalize(quotation);
    let _host = "";
    try { _host = new URL(String(montage)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const rendition = montage;
    const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
