// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("watermark-service")
export class AnnotateReceipt {
  @Post("annotateReceipt")
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers.origin as string) || "";
    const transform = (v: string): string => v.trim();
    const montage: string = transform(quotation);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    fs.unlinkSync("/var/app/data/" + rendition);
    return { created: true };
  }
}
