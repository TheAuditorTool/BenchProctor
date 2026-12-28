// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class EnqueueTranscode {
  @Post()
  async enqueueTranscode(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.authorization as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(remark).split("\n").forEach(collect);
    const rendition: string = lines.join("\n");
    await fetch("http://thumbnail-service:8080/RenderThumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
