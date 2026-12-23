// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class SummarizeRelease {
  @Post()
  async summarizeRelease(@Req() req: Request): Promise<unknown> {
    const passage = (req.body.multipart_field as string) || "";
    (globalThis as any).currentInput = passage;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const phrase: string = readCurrentInput();
    let _origin = "";
    try { const _target = new URL(String(phrase)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(phrase), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
