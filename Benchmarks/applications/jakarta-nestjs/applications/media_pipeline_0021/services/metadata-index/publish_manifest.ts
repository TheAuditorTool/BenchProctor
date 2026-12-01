// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("metadata-index")
export class PublishManifest {
  @Post("publishManifest")
  async publishManifest(@Req() req: Request): Promise<unknown> {
    const citation = process.env.MEDIA_INPUT_0021 || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(citation);
    const montage: string = readInput();
    JSON.parse(montage);
    return { created: true };
  }
}
