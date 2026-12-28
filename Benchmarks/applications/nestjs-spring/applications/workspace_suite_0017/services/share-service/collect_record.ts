// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class CollectRecord {
  @RequestMapping({ path: "share-service/collectRecord", method: RequestMethod.POST })
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.accept as string) || "";
    const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
    const footnote = payload.value;
    const reportSpecs = jsYaml.loadAll(String(footnote), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
