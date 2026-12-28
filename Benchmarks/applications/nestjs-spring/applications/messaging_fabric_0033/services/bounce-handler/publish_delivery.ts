// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller()
export class PublishDelivery {
  @RequestMapping({ path: "bounce-handler/publishDelivery", method: RequestMethod.POST })
  async publishDelivery(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const tokens = String(headline).split(',').filter((t) => t.length > 0);
    const bulletin = tokens.join(' ');
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
