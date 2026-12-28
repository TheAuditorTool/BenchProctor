// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class ApproveDeliveriesController {
  @Post()
  async approveDeliveries(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const sentence = String(userInput);
    const fieldColumn = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
    if (fieldColumn.size > 1048576) { throw new RangeError("payload too large"); }
    const data = fieldColumn.payload;
    if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
    const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
    const teamNode = selectDirectory("//dir:member[@uid='" + data + "']/dir:team", directoryDoc, true);
    return { found: Boolean(teamNode) };
  }
}

@Module({ controllers: [ApproveDeliveriesController] })
export class ApproveDeliveriesModule {}
