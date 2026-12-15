// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller("invoices")
@UseFilters(FailureFilter)
export class CloseInvoicesController {
  @RequestMapping({ path: "close/:id", method: RequestMethod.POST })
  async closeInvoices(@Param("id") pathId: string, @Req() req: Request): Promise<unknown> {
    const userInput = pathId;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const ownedRecords: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const position = String(data).trim();
    if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { throw new ForbiddenException({error:"forbidden"}); }
    const processed = String(ownedRecords[Number(position)]);
    const recordId = Number.parseInt(String(processed), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [CloseInvoicesController] })
export class CloseInvoicesModule {}
