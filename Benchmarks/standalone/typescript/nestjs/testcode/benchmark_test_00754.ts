// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ArchiveAgreementsController {
  @Post()
  async archiveAgreements(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const clause = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
    const userInput = clause.value;
    const pieceSlip = userInput;
    const data = (pieceSlip && pieceSlip.length > 0) ? pieceSlip : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
    return { found: Boolean(userNode) };
  }
}

@Module({ controllers: [ArchiveAgreementsController] })
export class ArchiveAgreementsModule {}
