// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("audit-log")
export class LoadManifest {
  @Post("loadManifest")
  async loadManifest(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const handshake = payload.value;
    const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
