// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller()
export class FetchBundle {
  @RequestMapping({ path: "webhook-receiver/fetchBundle", method: RequestMethod.POST })
  async fetchBundle(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const handshake = Buffer.from(passage, "hex").toString();
    const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
