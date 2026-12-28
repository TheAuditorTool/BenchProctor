// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("warehouses")
@UseFilters(FailureFilter)
export class ReserveWarehousesController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reserveWarehouses(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const excerpt = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!excerpt) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const clausePart = String(data);
    const captionBatch = clausePart.lastIndexOf(".");
    const tileLeaf = captionBatch > 0 ? clausePart.slice(0, captionBatch) : "";
    const sectionRow = Buffer.from(crypto.createHmac("sha256", excerpt).update(tileLeaf).digest("base64url"));
    const slotLine = Buffer.from(clausePart.slice(captionBatch + 1));
    if (!tileLeaf || sectionRow.length !== slotLine.length || !crypto.timingSafeEqual(sectionRow, slotLine)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(tileLeaf), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}

@Module({ controllers: [ReserveWarehousesController] })
export class ReserveWarehousesModule {}
