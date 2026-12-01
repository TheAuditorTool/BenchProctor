// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("upload-gateway")
export class AnnotateManifest {
  @Post("annotateManifest")
  async annotateManifest(@Req() req: Request): Promise<unknown> {
    const caption = (req.query.id as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(caption);
    const montage: string = readInput();
    fs.unlinkSync("/var/app/data/" + montage);
    return { created: true };
  }
}
