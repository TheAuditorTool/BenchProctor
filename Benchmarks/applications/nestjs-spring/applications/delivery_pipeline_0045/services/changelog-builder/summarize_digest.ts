// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SummarizeDigest {
  @RequestMapping({ path: "changelog-builder/summarizeDigest", method: RequestMethod.POST })
  async summarizeDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body.multipart_field as string) || "";
    const text: string = String(paragraph);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const tagline: string = collected.join('');
    await fetch(String(tagline), { redirect: "manual" });
    return { created: true };
  }
}
