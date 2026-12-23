// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("reservations")
@UseFilters(FailureFilter)
export class UpdateReservationsController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  async updateReservations(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    function layExtent(strip: string): string { return strip.normalize("NFC"); }
    const data: string = layExtent(userInput);
    const headingPiece = new Set(["config.json", "index.html", "readme.md"]);
    if (!headingPiece.has(data)) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = "/var/app/data/" + data;
    const fileContent = fs.readFileSync(checkedPath, "utf8");
    return fileContent;
  }
}

@Module({ controllers: [UpdateReservationsController] })
export class UpdateReservationsModule {}
