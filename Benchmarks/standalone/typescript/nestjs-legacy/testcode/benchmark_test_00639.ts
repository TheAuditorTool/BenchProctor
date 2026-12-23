// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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
export class ClosePrescriptionsController {
  @Post()
  async closePrescriptions(@Headers("x-forwarded-host") forwardedHost: string, @Res() res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portionTile: string = String(userInput);
    const detail: string[] = [];
    let fragment = 0;
    while (fragment < portionTile.length) { detail.push(portionTile.slice(fragment, fragment + 4096)); fragment += 4096; }
    const data: string = detail.join('');
    const card = String(data);
    if (!card.startsWith("/") || card.startsWith("//") || card.includes("\\") || /[\x00-\x20]/.test(card)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("Refresh", "0; url=" + String(card)).end(); return;
  }
}

@Module({ controllers: [ClosePrescriptionsController] })
export class ClosePrescriptionsModule {}
